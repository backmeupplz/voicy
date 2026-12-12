import { DocumentType } from '@typegoose/typegoose'
import {
  TranscriptionJob,
  TranscriptionJobModel,
  TranscriptionJobStatus,
  TranscriptionResultPart,
  WorkerEngineMetadata,
} from '@/models/TranscriptionJob'
import { Types } from 'mongoose'
import { WorkerClient, WorkerClientModel } from '@/models/WorkerClient'
import { cacheCompletedTranscriptionJob } from '@/helpers/transcriptionJobs/transcriptionResultCache'
import { emitWorkerJobActivity } from '@/helpers/activityStream'
import { safeWorkerSourceUrl } from '@/helpers/sourceUrlSecurity'
import publishCompletedTranscriptionJob from '@/helpers/transcriptionJobs/publishCompletedTranscriptionJob'
import publishTranscriptionJobProgress from '@/helpers/transcriptionJobs/publishTranscriptionJobProgress'

const MAX_RESULT_TEXT_LENGTH = 100000
const MAX_RESULT_PARTS = 5000

type TimestampedJob = DocumentType<TranscriptionJob> & {
  createdAt?: Date
  updatedAt?: Date
}

type WorkerQueueBucket = 'oldest' | 'newest'

export class WorkerApiError extends Error {
  status: number
  code: string

  constructor(status: number, code: string) {
    super(code)
    this.status = status
    this.code = code
  }
}

function workerId(workerClient: DocumentType<WorkerClient>) {
  return workerClient._id.toString()
}

function assertObjectId(id: string) {
  if (!Types.ObjectId.isValid(id)) {
    throw new WorkerApiError(400, 'invalid_job_id')
  }
}

function truncateError(error: unknown) {
  const message =
    typeof error === 'string'
      ? error
      : error instanceof Error
      ? error.message
      : 'Unknown worker error'
  return message.slice(0, 2000)
}

function maxAttempts() {
  const configured = Number(process.env.VOICY_WORKER_MAX_ATTEMPTS || 3)
  return Number.isFinite(configured) && configured > 0 ? configured : 3
}

function staleActiveJobMs() {
  const configured = Number(
    process.env.VOICY_WORKER_STALE_ACTIVE_JOB_MS || 15 * 60 * 1000
  )
  return Number.isFinite(configured) && configured > 0
    ? configured
    : 15 * 60 * 1000
}

// Idle workers poll every few seconds; busy ones heartbeat every 30 s.
const WORKER_ONLINE_MS = 90 * 1000

function onlineCutoff() {
  return new Date(Date.now() - WORKER_ONLINE_MS)
}

async function yieldsNewWork(workerClient: DocumentType<WorkerClient>) {
  if (!workerClient.standby) {
    return false
  }
  return Boolean(
    await WorkerClientModel.exists({
      _id: { $ne: workerClient._id },
      enabled: true,
      standby: { $ne: true },
      lastSeenAt: { $gte: onlineCutoff() },
    })
  )
}

function maxFileSize(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : undefined
}

function queueBucket(value: unknown): WorkerQueueBucket {
  return value === 'newest' ? 'newest' : 'oldest'
}

function createdAtSort(bucket: WorkerQueueBucket) {
  return { createdAt: bucket === 'newest' ? -1 : 1 }
}

function readyJobSort(bucket: WorkerQueueBucket) {
  const direction = bucket === 'newest' ? -1 : 1
  return { downloadedAt: direction, createdAt: direction }
}

function validateResultText(text: unknown) {
  if (typeof text !== 'string') {
    throw new WorkerApiError(400, 'result_text_required')
  }
  if (text.length > MAX_RESULT_TEXT_LENGTH) {
    throw new WorkerApiError(400, 'result_text_too_large')
  }
  return text
}

function validateProgressText(text: unknown) {
  if (text === undefined) {
    return undefined
  }
  if (typeof text !== 'string') {
    throw new WorkerApiError(400, 'invalid_progress_text')
  }
  if (text.length > MAX_RESULT_TEXT_LENGTH) {
    throw new WorkerApiError(400, 'progress_text_too_large')
  }
  return text
}

function validateResultParts(parts: unknown): TranscriptionResultPart[] {
  if (parts === undefined) {
    return undefined
  }
  if (!Array.isArray(parts) || parts.length > MAX_RESULT_PARTS) {
    throw new WorkerApiError(400, 'invalid_result_parts')
  }
  return parts.map((part) => {
    if (!part || typeof part !== 'object') {
      throw new WorkerApiError(400, 'invalid_result_part')
    }
    const { timeCode, text } = part as TranscriptionResultPart
    if (timeCode !== undefined && typeof timeCode !== 'string') {
      throw new WorkerApiError(400, 'invalid_result_part_timecode')
    }
    if (typeof text !== 'string') {
      throw new WorkerApiError(400, 'invalid_result_part_text')
    }
    return { timeCode, text }
  })
}

function validateOptionalString(value: unknown, code: string) {
  if (value === undefined) {
    return undefined
  }
  if (typeof value !== 'string') {
    throw new WorkerApiError(400, code)
  }
  return value
}

function validateDuration(value: unknown) {
  if (value === undefined) {
    return undefined
  }
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new WorkerApiError(400, 'invalid_duration')
  }
  return value
}

function validateEngineMetadata(value: unknown): WorkerEngineMetadata {
  if (value === undefined) {
    return undefined
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new WorkerApiError(400, 'invalid_engine_metadata')
  }
  return value as WorkerEngineMetadata
}

export function serializeJob(job: DocumentType<TranscriptionJob>) {
  const timestampedJob = job as TimestampedJob
  return {
    id: job._id.toString(),
    status: job.status,
    chatId: job.chatId,
    telegramChatId: job.telegramChatId,
    telegramChatType: job.telegramChatType,
    sourceMessageId: job.sourceMessageId,
    statusMessageId: job.statusMessageId,
    requestMessageId: job.requestMessageId,
    fileId: job.fileId,
    fileUniqueId: job.fileUniqueId,
    filePath: job.filePath,
    localSourcePath: job.localSourcePath,
    fileSize: job.fileSize,
    mimeType: job.mimeType,
    fileName: job.fileName,
    sourceKind: job.sourceKind,
    sourceUrl: safeWorkerSourceUrl(job.sourceUrl),
    requestedByUserId: job.requestedByUserId,
    forwardedFromUserId: job.forwardedFromUserId,
    forwardedSenderName: job.forwardedSenderName,
    recognitionLanguageHint: job.recognitionLanguageHint,
    partialResultText: job.partialResultText,
    lastProgressAt: job.lastProgressAt,
    lastProgressPublishedAt: job.lastProgressPublishedAt,
    attempts: job.attempts,
    claimedAt: job.claimedAt,
    downloadedAt: job.downloadedAt,
    heartbeatAt: job.heartbeatAt,
    createdAt: timestampedJob.createdAt,
    updatedAt: timestampedJob.updatedAt,
  }
}

export async function claimDownloadJob(
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown> = {}
) {
  if (await yieldsNewWork(workerClient)) {
    return null
  }
  const now = new Date()
  const bucket = queueBucket(body.bucket)
  const sizeLimit = maxFileSize(body.maxFileSize)
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      status: {
        $in: [
          TranscriptionJobStatus.queuedForDownload,
          TranscriptionJobStatus.queued,
        ],
      },
      ...(sizeLimit ? { fileSize: { $lte: sizeLimit } } : {}),
    },
    {
      $set: {
        status: TranscriptionJobStatus.downloading,
        workerId: workerId(workerClient),
        claimedAt: now,
        heartbeatAt: now,
      },
      $inc: { attempts: 1 },
    },
    { sort: createdAtSort(bucket), returnDocument: 'after' }
  )

  if (job) {
    await WorkerClientModel.updateOne(
      { _id: workerClient._id },
      { $set: { lastClaimedAt: now } }
    )
  }

  return job
}

export function claimReadyJob(workerClient: DocumentType<WorkerClient>) {
  return claimReadyJobFromBucket(workerClient)
}

export async function claimReadyJobFromBucket(
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown> = {}
) {
  const now = new Date()
  const staleCutoff = new Date(now.getTime() - staleActiveJobMs())
  const bucket = queueBucket(body.bucket)
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      workerId: workerId(workerClient),
      localSourcePath: { $exists: true, $ne: '' },
      $or: [
        { status: TranscriptionJobStatus.ready },
        {
          status: {
            $in: [
              TranscriptionJobStatus.transcribing,
              TranscriptionJobStatus.processing,
            ],
          },
          $or: [
            { heartbeatAt: { $lt: staleCutoff } },
            {
              heartbeatAt: { $exists: false },
              claimedAt: { $lt: staleCutoff },
            },
          ],
        },
      ],
    },
    {
      $set: {
        status: TranscriptionJobStatus.transcribing,
        heartbeatAt: now,
      },
    },
    { sort: readyJobSort(bucket), returnDocument: 'after' }
  )

  if (job) {
    publishTranscriptionJobProgress(job, 'processing').catch((error) =>
      console.error('Failed to publish transcription job start', error)
    )
    emitWorkerJobActivity(job, 'started')
  }

  return job
}

export async function startTranscriptionJob(
  jobId: string,
  workerClient: DocumentType<WorkerClient>
) {
  assertObjectId(jobId)
  const now = new Date()
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: TranscriptionJobStatus.ready,
      localSourcePath: { $exists: true, $ne: '' },
    },
    {
      $set: {
        status: TranscriptionJobStatus.transcribing,
        heartbeatAt: now,
      },
    },
    { returnDocument: 'after' }
  )
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }
  publishTranscriptionJobProgress(job, 'processing').catch((error) =>
    console.error('Failed to publish transcription job start', error)
  )
  emitWorkerJobActivity(job, 'started')
  return job
}

export async function claimNextJob(workerClient: DocumentType<WorkerClient>) {
  const readyJob = await claimReadyJob(workerClient)
  if (readyJob) {
    return readyJob
  }
  if (await yieldsNewWork(workerClient)) {
    return null
  }

  const now = new Date()
  const legacyJob = await TranscriptionJobModel.findOneAndUpdate(
    {
      status: TranscriptionJobStatus.queued,
      sourceUrl: { $exists: true, $ne: '' },
    },
    {
      $set: {
        status: TranscriptionJobStatus.processing,
        workerId: workerId(workerClient),
        claimedAt: now,
        heartbeatAt: now,
      },
      $inc: { attempts: 1 },
    },
    { sort: { createdAt: 1 }, returnDocument: 'after' }
  )

  if (legacyJob) {
    await WorkerClientModel.updateOne(
      { _id: workerClient._id },
      { $set: { lastClaimedAt: now } }
    )
    publishTranscriptionJobProgress(legacyJob, 'processing').catch((error) =>
      console.error('Failed to publish transcription job start', error)
    )
    emitWorkerJobActivity(legacyJob, 'started')
  }

  return legacyJob
}

export async function markJobDownloaded(
  jobId: string,
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown>
) {
  assertObjectId(jobId)
  const localSourcePath = validateOptionalString(
    body.localSourcePath,
    'invalid_local_source_path'
  )
  if (!localSourcePath?.trim()) {
    throw new WorkerApiError(400, 'local_source_path_required')
  }
  const now = new Date()
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: TranscriptionJobStatus.downloading,
    },
    {
      $set: {
        status: TranscriptionJobStatus.ready,
        localSourcePath,
        downloadedAt: now,
        heartbeatAt: now,
      },
      $unset: { lastError: '' },
    },
    { returnDocument: 'after' }
  )
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }
  return job
}

export async function getOwnedJob(
  jobId: string,
  workerClient: DocumentType<WorkerClient>
) {
  assertObjectId(jobId)
  const job = await TranscriptionJobModel.findOne({
    _id: jobId,
    workerId: workerId(workerClient),
    status: {
      $in: [
        TranscriptionJobStatus.downloading,
        TranscriptionJobStatus.ready,
        TranscriptionJobStatus.transcribing,
        TranscriptionJobStatus.processing,
      ],
    },
  })
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }
  return job
}

export async function heartbeatJob(
  jobId: string,
  workerClient: DocumentType<WorkerClient>
) {
  assertObjectId(jobId)
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: {
        $in: [
          TranscriptionJobStatus.downloading,
          TranscriptionJobStatus.ready,
          TranscriptionJobStatus.transcribing,
          TranscriptionJobStatus.processing,
        ],
      },
    },
    { $set: { heartbeatAt: new Date() } },
    { returnDocument: 'after' }
  )
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }
  return job
}

export async function updateJobProgress(
  jobId: string,
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown>
) {
  assertObjectId(jobId)
  const partialResultText = validateProgressText(body.text)
  const partialResultParts = validateResultParts(body.parts)
  if (!partialResultText?.trim() && !partialResultParts?.length) {
    throw new WorkerApiError(400, 'progress_text_required')
  }
  const recognitionLanguage = validateOptionalString(
    body.language,
    'invalid_language'
  )
  const workerEngine = validateOptionalString(body.engine, 'invalid_engine')
  const duration = validateDuration(body.duration)
  const workerEngineMetadata = validateEngineMetadata(body.metadata)
  const now = new Date()
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: {
        $in: [
          TranscriptionJobStatus.transcribing,
          TranscriptionJobStatus.processing,
        ],
      },
    },
    {
      $set: {
        partialResultText,
        partialResultParts,
        recognitionLanguage,
        workerEngine,
        duration,
        workerEngineMetadata,
        heartbeatAt: now,
        lastProgressAt: now,
      },
    },
    { returnDocument: 'after' }
  )
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }

  try {
    await publishTranscriptionJobProgress(job, 'partial')
  } catch (error) {
    console.error('Failed to publish transcription job progress', error)
  }
  return job
}

export async function completeJob(
  jobId: string,
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown>
) {
  assertObjectId(jobId)
  const resultText = validateResultText(body.text)
  const resultParts = validateResultParts(body.parts)
  const recognitionLanguage = validateOptionalString(
    body.language,
    'invalid_language'
  )
  const workerEngine = validateOptionalString(body.engine, 'invalid_engine')
  const duration = validateDuration(body.duration)
  const workerEngineMetadata = validateEngineMetadata(body.metadata)
  const now = new Date()
  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: {
        $in: [
          TranscriptionJobStatus.transcribing,
          TranscriptionJobStatus.processing,
        ],
      },
    },
    {
      $set: {
        resultText,
        resultParts,
        recognitionLanguage,
        workerEngine,
        duration,
        workerEngineMetadata,
        heartbeatAt: now,
      },
      $unset: { lastError: '' },
    },
    { returnDocument: 'after' }
  )
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }

  try {
    await publishCompletedTranscriptionJob(job)
  } catch (error) {
    console.error('Failed to publish completed transcription job', error)
    throw error
  }

  try {
    await cacheCompletedTranscriptionJob(job)
  } catch (error) {
    console.error('Failed to cache completed transcription job', error)
  }

  const completedJob = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: {
        $in: [
          TranscriptionJobStatus.transcribing,
          TranscriptionJobStatus.processing,
        ],
      },
    },
    {
      $set: {
        status: TranscriptionJobStatus.completed,
        heartbeatAt: now,
        completedAt: now,
      },
      $unset: { lastError: '', activeMediaCacheKey: '' },
    },
    { returnDocument: 'after' }
  )
  if (!completedJob) {
    throw new WorkerApiError(404, 'job_not_found')
  }
  emitWorkerJobActivity(completedJob, 'completed')
  return completedJob
}

export async function failJob(
  jobId: string,
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown>
) {
  assertObjectId(jobId)
  const retryable =
    body.retryable === undefined ? true : Boolean(body.retryable)
  const now = new Date()
  const currentJob = await getOwnedJob(jobId, workerClient)
  const shouldRetry = retryable && currentJob.attempts < maxAttempts()
  const update = shouldRetry
    ? {
        $set: {
          status: TranscriptionJobStatus.queuedForDownload,
          lastError: truncateError(body.error),
        },
        $unset: {
          workerId: '',
          claimedAt: '',
          heartbeatAt: '',
          localSourcePath: '',
          downloadedAt: '',
        },
      }
    : {
        $set: {
          status: TranscriptionJobStatus.failed,
          lastError: truncateError(body.error),
          heartbeatAt: now,
          failedAt: now,
        },
        $unset: {
          activeMediaCacheKey: '',
        },
      }

  const job = await TranscriptionJobModel.findOneAndUpdate(
    {
      _id: jobId,
      workerId: workerId(workerClient),
      status: {
        $in: [
          TranscriptionJobStatus.downloading,
          TranscriptionJobStatus.ready,
          TranscriptionJobStatus.transcribing,
          TranscriptionJobStatus.processing,
        ],
      },
    },
    update,
    { returnDocument: 'after' }
  )
  if (!job) {
    throw new WorkerApiError(404, 'job_not_found')
  }
  publishTranscriptionJobProgress(job, shouldRetry ? 'retrying' : 'failed', {
    force: true,
  }).catch((error) =>
    console.error('Failed to publish transcription job failure', error)
  )
  emitWorkerJobActivity(job, shouldRetry ? 'retrying' : 'failed')
  return job
}

export async function listWorkers(workerClient: DocumentType<WorkerClient>) {
  const cutoff = onlineCutoff().getTime()
  const workers = await WorkerClientModel.find({ enabled: true }).sort({
    name: 1,
  })
  return {
    self: workerClient.name,
    workers: workers.map((worker) => ({
      name: worker.name,
      active: !worker.standby,
      online: (worker.lastSeenAt?.getTime() || 0) >= cutoff,
      lastSeenAt: worker.lastSeenAt,
    })),
  }
}

export async function setActiveWorker(
  workerClient: DocumentType<WorkerClient>,
  body: Record<string, unknown>
) {
  const name = body.name
  if (
    typeof name !== 'string' ||
    !(await WorkerClientModel.exists({ name, enabled: true }))
  ) {
    throw new WorkerApiError(404, 'worker_not_found')
  }
  await WorkerClientModel.updateOne({ name }, { $set: { standby: false } })
  await WorkerClientModel.updateMany(
    { name: { $ne: name } },
    { $set: { standby: true } }
  )
  return listWorkers(workerClient)
}

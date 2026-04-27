import mongoose from 'mongoose';
import type { IAuditLog } from '../types/types.js';

const auditLogSchema = new mongoose.Schema<IAuditLog>({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: String, 
  entity: String, 
  entityId: String,
  path: String,
  timestamp: { type: Date, default: Date.now }
});

const AuditLog = mongoose.model<IAuditLog>('AuditLog', auditLogSchema);

export default AuditLog;

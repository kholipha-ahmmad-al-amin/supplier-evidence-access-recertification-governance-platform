import { randomUUID } from 'node:crypto';
export const Roles = Object.freeze({ ACCESS_OWNER: 'access_owner', MANAGER: 'manager', RECERTIFICATION_AUTHORITY: 'recertification_authority', ACCESS_ADMINISTRATOR: 'access_administrator', ASSURANCE_REVIEWER: 'assurance_reviewer' });
export const Statuses = Object.freeze({ REGISTERED: 'registered', ATTESTED: 'attested', CONFIRMED: 'confirmed', UPDATED: 'updated', CLOSED: 'closed' });
export class DomainError extends Error { constructor(message, code = 'DOMAIN_RULE', statusCode = 422) { super(message); this.name = 'DomainError'; this.code = code; this.statusCode = statusCode; } }
const text = (value, label) => { if (typeof value !== 'string' || !value.trim()) throw new DomainError(`${label} is required.`, 'VALIDATION_ERROR', 400); return value.trim(); };
export class RecertificationGovernanceService {
  constructor({ cases = [], persist = async () => {}, now = () => new Date().toISOString() } = {}) { this.cases = structuredClone(cases); this.persist = persist; this.now = now; }
  list() { return structuredClone(this.cases); }
  get(id) { return structuredClone(this.#find(id)); }
  async register(actor, input) { this.#role(actor, Roles.ACCESS_OWNER); const item = { id: randomUUID(), supplier: text(input.supplier, 'supplier'), subjectId: text(input.subjectId, 'subjectId'), reviewCycle: text(input.reviewCycle, 'reviewCycle'), status: Statuses.REGISTERED, audit: [this.#event('recertification_registered', actor, {})] }; this.cases.push(item); await this.persist({ cases: this.cases }); return this.get(item.id); }
  async attest(id, actor, input) { this.#role(actor, Roles.MANAGER); return this.#advance(id, Statuses.REGISTERED, Statuses.ATTESTED, 'manager_attested', actor, { attestationReference: text(input.attestationReference, 'attestationReference') }); }
  async confirm(id, actor, input) { this.#role(actor, Roles.RECERTIFICATION_AUTHORITY); return this.#advance(id, Statuses.ATTESTED, Statuses.CONFIRMED, 'recertification_confirmed', actor, { confirmationReference: text(input.confirmationReference, 'confirmationReference') }); }
  async update(id, actor, input) { this.#role(actor, Roles.ACCESS_ADMINISTRATOR); return this.#advance(id, Statuses.CONFIRMED, Statuses.UPDATED, 'entitlement_updated', actor, { executionReference: text(input.executionReference, 'executionReference') }); }
  async close(id, actor, input) { this.#role(actor, Roles.ASSURANCE_REVIEWER); return this.#advance(id, Statuses.UPDATED, Statuses.CLOSED, 'recertification_closed', actor, { outcome: text(input.outcome, 'outcome') }); }
  #find(id) { const item = this.cases.find((candidate) => candidate.id === id); if (!item) throw new DomainError('Recertification case was not found.', 'NOT_FOUND', 404); return item; }
  #role(actor, role) { if (!actor?.id || actor.role !== role) throw new DomainError(`Only ${role} may perform this action.`, 'FORBIDDEN', 403); }
  async #advance(id, from, to, type, actor, detail) { const item = this.#find(id); if (item.status !== from) throw new DomainError(`Case must be ${from} before this action.`, 'INVALID_STATE'); item.status = to; item.audit.push(this.#event(type, actor, detail)); await this.persist({ cases: this.cases }); return this.get(item.id); }
  #event(type, actor, detail) { return { id: randomUUID(), type, actorId: actor.id, actorRole: actor.role, occurredAt: this.now(), detail }; }
}

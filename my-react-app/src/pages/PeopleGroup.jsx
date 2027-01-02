import {useState} from 'react'
import '../stylesheet/PeopleGroup.css'

//sample data 
const groups = [{ id: 'group-1', groupName: 'Group 1', memberIds: ['person-1'], members: ['Member 1'] }]
const people = [{ id: 'person-1', name: 'Person 1' }]

export default function PeopleGroup() {

  // state for modals
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showModifyModal, setShowModifyModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [entityType, setEntityType] = useState('person') // person or group

  return (
    <div className="page people-group-page">
      <div className="header people-group-header">
        <h1 className="people-group-title">People & Groups</h1>
        <button className="people-group-action people-group-action-create" type="button" onClick={() => setShowCreateModal(true)}>Create</button>
        <button className="people-group-action" type="button" onClick={() => setShowModifyModal(true)}>Modify</button>
        <button className="people-group-action" type="button" onClick={() => setShowDeleteModal(true)}>Delete</button>
      </div>

      <div className="table people-group-tables">
        <GroupsTable
          groups={groups}
        />
        <PeopleTable
          people={people}
        />
      </div>

      {showCreateModal && (
        <PersonOrGroupModal
          mode="create"
          people={people}
          type={entityType}
          setType={setEntityType}
          onClose={() => setShowCreateModal(false)}
        />
      )}

      {showModifyModal && (
        <ModifyModal
          groups={groups}
          people={people}
          onClose={() => setShowModifyModal(false)}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          groups={groups}
          people={people}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  )
}

function GroupsTable({ groups }) {
  return (
    <section className="people-group-card">
      <h2 className="people-group-card-title">Groups</h2>
      <table className="people-group-data-table">
        <thead>
          <tr>
            <th>Group Name</th>
            <th>Members</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <tr key={group.id}>
              <td>{group.groupName}</td>
              <td>{group.members.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function PeopleTable({ people }) {
  return (
    <section className="people-group-card">
      <h2 className="people-group-card-title">People</h2>
      <table className="people-group-data-table">
        <thead>
          <tr>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <td>{person.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function ModifyModal({ groups, people, onClose }) {
  const [type, setType] = useState('person')
  const [selectedPersonId, setSelectedPersonId] = useState('')
  const [selectedGroupId, setSelectedGroupId] = useState('')
  const [selectedMemberId, setSelectedMemberId] = useState('')
  const [draftMemberIds, setDraftMemberIds] = useState([])
  const [personName, setPersonName] = useState('')
  const [groupName, setGroupName] = useState('')
  const [memberName, setMemberName] = useState('')
  const selectedPerson = people.find((person) => person.id === selectedPersonId)
  const selectedGroup = groups.find((group) => group.id === selectedGroupId)
  const selectedMember = people.find((person) => person.id === selectedMemberId)
  const draftMembers = []


  // get name
  for (const person of people) {
    if (draftMemberIds.includes(person.id)) {
      draftMembers.push(person.name)
    }
  }

  function handleAddMember() {
    if (!selectedMember) {
      return
    }

    setDraftMemberIds((currentIds) => (
      currentIds.includes(selectedMemberId)
        ? currentIds
        : [...currentIds, selectedMemberId]
    ))
  }

  {/*TODO update submit*/}
  function handleSubmit(event) {
    event.preventDefault()
    onClose()
  }

  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSubmit}>
        <h2>Modify People & Groups</h2>
        <div>
          <label>
            <input
              type="radio"
              name="modifyType"
              checked={type === 'person'}
              onChange={() => setType('person')}
            /> People
          </label>
          <label>
            <input
              type="radio"
              name="modifyType"
              checked={type === 'group'}
              onChange={() => setType('group')}
            /> Group
          </label>
        </div>

        {type === 'person' ? (
          <>
            <label>
              Select a person
              <select
                value={selectedPersonId}
                onChange={(event) => {
                  const person = people.find((item) => item.id === event.target.value)
                  setSelectedPersonId(event.target.value)
                  setPersonName(person?.name ?? '')
                }}
              >
                <option value="">Select a person</option>
                {people.map((person) => (
                  <option key={person.id} value={person.id}>{person.name}</option>
                ))}
              </select>
            </label>
            {selectedPerson && (
              <label>
                Person Name
                <input
                  type="text"
                  value={personName}
                  onChange={(event) => setPersonName(event.target.value)}
                  required
                />
              </label>
            )}
          </>
        ) : (
          <>
            <label>
              Select a group
              <select
                value={selectedGroupId}
                onChange={(event) => {
                  const group = groups.find((item) => item.id === event.target.value)
                  setSelectedGroupId(event.target.value)
                  setGroupName(group?.groupName ?? '')
                  setSelectedMemberId('')
                  setMemberName('')
                  setDraftMemberIds(group?.memberIds ?? [])
                }}
              >
                <option value="">Select a group</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>{group.groupName}</option>
                ))}
              </select>
            </label>
            {selectedGroup && (
              <>
                <label>
                  Group Name
                  <input
                    type="text"
                    value={groupName}
                    onChange={(event) => setGroupName(event.target.value)}
                    required
                  />
                </label>
                <label>
                  Select a member
                  <select
                    value={selectedMemberId}
                    onChange={(event) => {
                      const member = people.find((item) => item.id === event.target.value)
                      setSelectedMemberId(event.target.value)
                      setMemberName(member?.name ?? '')
                    }}
                  >
                    <option value="">Select a member</option>
                    {people.map((person) => (
                      <option key={person.id} value={person.id}>{person.name}</option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  disabled={!selectedMember || draftMemberIds.includes(selectedMemberId)} //{/*new member should not be empty nor already be part of the group*/}
                  onClick={handleAddMember}
                >
                  Add Member
                </button>
                <p>Members: {draftMembers.join(', ') || '--'}</p>
                {selectedMember && (
                  <label>
                    Member Name
                    <input
                      type="text"
                      value={memberName}
                      onChange={(event) => setMemberName(event.target.value)}
                      required
                    />
                  </label>
                )}
              </>
            )}
          </>
        )}

        <div className="modal-actions">
          <button type="submit">Save Changes</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

function DeleteModal({ groups, people, onClose }) {
  const [type, setType] = useState('person')
  const [selectedPersonId, setSelectedPersonId] = useState('')
  const [selectedGroupId, setSelectedGroupId] = useState('')
  const [selectedMemberId, setSelectedMemberId] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)
  const selectedPerson = people.find((person) => person.id === selectedPersonId)
  const selectedGroup = groups.find((group) => group.id === selectedGroupId)
  const selectedMember = people.find((person) => person.id === selectedMemberId)
  const canDelete = type === 'person'
    ? Boolean(selectedPerson)
    : Boolean(selectedGroup && selectedMember)

  function handleSubmit(event) {
    event.preventDefault()
    setShowConfirmation(true)
  }

  if (showConfirmation) {
    return (
      <div className="modal-overlay">
        <div className="modal-box" role="dialog">
          <h2 id="delete-confirmation-title">Confirm Delete</h2>
          <p>Are you sure you want to delete this?</p>
          <div className="modal-actions">
            <button type="button" onClick={onClose}>Delete</button>
            <button type="button" onClick={() => setShowConfirmation(false)}>Cancel</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSubmit}>
        <h2>Delete People & Groups</h2>
        <div>
          <label>
            <input
              type="radio"
              name="deleteType"
              checked={type === 'person'}
              onChange={() => setType('person')}
            /> People
          </label>
          <label>
            <input
              type="radio"
              name="deleteType"
              checked={type === 'group'}
              onChange={() => setType('group')}
            /> Group
          </label>
        </div>

        {type === 'person' ? (
          <label>
            Select a person
            <select
              value={selectedPersonId}
              onChange={(event) => setSelectedPersonId(event.target.value)}
            >
              <option value="">Select a person</option>
              {people.map((person) => (
                <option key={person.id} value={person.id}>{person.name}</option>
              ))}
            </select>
          </label>
        ) : (
          <>
            <label>
              Select a group
              <select
                value={selectedGroupId}
                onChange={(event) => {
                  setSelectedGroupId(event.target.value)
                  setSelectedMemberId('')
                }}
              >
                <option value="">Select a group</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>{group.groupName}</option>
                ))}
              </select>
            </label>
            {selectedGroup && (
              <label>
                Select a group member
                <select
                  value={selectedMemberId}
                  onChange={(event) => setSelectedMemberId(event.target.value)}
                >
                  <option value="">Select a member</option>
                  {people
                    .filter((person) => selectedGroup.memberIds.includes(person.id))
                    .map((person) => (
                      <option key={person.id} value={person.id}>{person.name}</option>
                    ))}
                </select>
              </label>
            )}
          </>
        )}

        <div className="modal-actions">
          {canDelete && <button type="submit">Delete</button>}
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

function PersonOrGroupModal({ mode, type, setType, people, onClose }) {
  const [name, setName] = useState('')
  const [selectedMemberIds, setSelectedMemberIds] = useState([])

  function toggleMember(id) {
    setSelectedMemberIds((currentIds) => (
      currentIds.includes(id)
        ? currentIds.filter((memberId) => memberId !== id)
        : [...currentIds, id]
    ))
  }

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSubmit}>
        <h2>{mode === 'edit' ? 'Edit' : 'Create'}{' '}
          {type === 'group' ? 'Group' : 'Person'}
        </h2>

        {/*show for group only, not individual*/}
        {mode === 'create' && (
          <div>
            <label>
              <input
                type="radio"
                name="entityType"
                checked={type === 'group'}
                onChange={() => setType('group')}
              /> Group
            </label>
            <label>
              <input
                type="radio"
                name="entityType"
                checked={type === 'person'}
                onChange={() => setType('person')}
              /> People
            </label>
          </div>
        )}

        <label>
          {type === 'group' ? 'Group Name' : 'Person Name'}
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        {type === 'group' && (
          <div>
            <p>Select Members:</p>
            {people.map((person) => (
              <label key={person.id}>
                <input
                  type="checkbox"
                  checked={selectedMemberIds.includes(person.id)}
                  onChange={() => toggleMember(person.id)}
                />
                {person.name}
              </label>
            ))}
          </div>
        )}

        <div className="modal-actions">
          <button type="submit">{mode === 'edit' ? 'Save Changes' : 'Submit'}</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
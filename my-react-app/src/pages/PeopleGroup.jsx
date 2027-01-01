import {useState} from 'react'
import '../stylesheet/PeopleGroup.css'

//sample data 
const groups = [{ id: 'group-1', groupName: 'Group 1', memberIds: ['person-1'], members: ['Member 1'] }]
const people = [{ id: 'person-1', name: 'Person 1' }]

export default function PeopleGroup() {

  // state for modals
  const [showModal, setShowModal] = useState(false)
  const [modalMode, setModalMode] = useState('create') // edit or creatte
  const [entityType, setEntityType] = useState('person') // person or group

  // modify modal info when create button is clicked
  function handleCreate() {
    setModalMode('create')
    setEntityType('person')
    setShowModal(true)
  }

  // modify modal info when edit  button is clicked
  function handleEdit(type) {
    setModalMode('edit')
    setEntityType(type)
    setShowModal(true)
  }

  // close modal upon saving
  function handleSave() {
    setShowModal(false)
  }

  return (
    <div className="page">
      <div className="header">
        <h1>People & Groups</h1>
        <button type="button" onClick={handleCreate}>Create</button>
      </div>

      <div className="table">
        <GroupsTable
          groups={groups}
          onEdit={() => handleEdit('group')}
        />
        <PeopleTable
          people={people}
          onEdit={() => handleEdit('person')}
        />
      </div>

      {showModal && (
        <PersonOrGroupModal
          mode={modalMode}
          type={entityType}
          setType={setEntityType}
          people={people}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}

function GroupsTable({ groups, onEdit }) {
  return (
    <section>
      <h2>Groups</h2>
      <table>
        <thead>
          <tr>
            <th>Group Name</th>
            <th>Members</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <tr key={group.id}>
              <td>{group.groupName}</td>
              <td>{group.members.join(', ')}</td>
              <td>
                <button type="button" onClick={() => onEdit(group)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function PeopleTable({ people, onEdit }) {
  return (
    <section>
      <h2>People</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <td>{person.name}</td>
              <td>
                <button type="button" onClick={() => onEdit(person)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

function PersonOrGroupModal({ mode, type, setType, people, onSave, onClose }) {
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
    onSave()
  }

  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSubmit}>
        <h2>{mode === 'edit' ? 'Edit' : 'Create'} 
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
              /> Individual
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
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">{mode === 'edit' ? 'Save Changes' : 'Submit'}</button>
        </div>
      </form>
    </div>
  )
}
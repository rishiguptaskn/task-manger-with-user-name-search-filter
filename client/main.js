// import { Template } from 'meteor/templating';
// import { Contacts } from '../imports/ui/contacts';
// import { Meteor } from 'meteor/meteor';

// // subscribe to the contacts publication
// Meteor.subscribe('contacts');

// Template.contactManager.helpers({
//   filteredContacts() {
//     const query = Session.get('search') || '';
//     return Contacts.find({ name: { $regex: query, $options: 'i' } });
//   }
// });


// // const query = Session.get('search') || '';
// // return Contacts.find({ name: { $regex: query, $options: 'i' } });
// // Session.get('search') retrieves the current search term (typed in the input field).

// // If nothing is typed, it defaults to ''.

// // Contacts.find({ name: { $regex: query, $options: 'i' } }) searches the name field for anything that matches query, case-insensitively ('i').



// Template.contactManager.events({
//   'submit #addContacts'(event) {
//     event.preventDefault();
//     const {name, email, phone}=event.target;
//     Contacts.insert({
//       name:name.value,
//       email:email.value,
//       phone:phone.value
//     })
//     event.target.reset();
//   },

// 'input #search'(e) {
//     Session.set('search', e.target.value);
//   },


// //   Every time the user types a letter in the search box:

// // This event fires.

// // Session.set('search', ...) updates the Session variable 'search'.

// // Session.get('search') reads the current value of the 'search' Session variable.

// // The helper then queries MongoDB for contacts matching the search text.

// // Reactivity in Action
// // Meteor helpers are reactive, which means:

// // When Session.set('search', ...) changes → the helper automatically re-runs.

// // When Contacts collection changes → the helper automatically re-runs.

// // This is why your contact list updates in real-time as you type.


// //   This is an event handler for your search input field.

// // It says: “Whenever the user types in the input box with id="search", save the current value in a Meteor Session variable called 'search'.”

// // The Session variable is then used in your helper to filter contacts in real-time.



//   'click .delete'() {
//     Contacts.remove(this._id);
//   },

//   'click .edit'() {
//     const newName = prompt('New name', this.name);
//     if (newName) Contacts.update(this._id, { $set: { name: newName } });
//   },


// });
import { Template } from 'meteor/templating';
import { Contacts } from '/imports/api/contacts';
import { Meteor } from 'meteor/meteor';
import './main.html';

window.Contacts = Contacts;

Meteor.subscribe('contacts');

Template.contactManager.helpers({
  filteredContacts() {
    const query = Session.get('search') || '';
    return Contacts.find({ name: { $regex: query, $options: 'i' } });
  }
});

Template.contactManager.events({
  'submit #addContact'(e) {
    e.preventDefault();
    const { name, email, phone } = e.target;
    Contacts.insert({ name: name.value, email: email.value, phone: phone.value, createdAt: new Date() });
    e.target.reset();
  },

  'input #search'(e) {
    Session.set('search', e.target.value);
  },

  'click .delete'() {
    Contacts.remove(this._id);
  },

  'click .edit'() {
    const newName = prompt('New name', this.name);
    if (newName) Contacts.update(this._id, { $set: { name: newName } });
  }


//   prompt takes two arguments: the message and an optional default value.

// It will only work in the browser, so don’t try using it in server code.

// If you still don’t see prompt recognized in VS Code, your file might be treated as Node.js context. You can ignore the warning; it works fine in the browser. Or use window.prompt to make it explicit:



});

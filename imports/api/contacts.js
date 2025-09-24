import { Mongo } from 'meteor/mongo';
export const Contacts = new Mongo.Collection('contacts');

// Allow rules for client-side operations
Contacts.allow({
  insert() { return true; },
  update() { return true; },
  remove() { return true; }
});

// This code:

// Contacts.allow({
//   insert() { return true; },
//   update() { return true; },
//   remove() { return true; }
// });


// is the server’s permission slip.

// insert() { return true; } → “Yes, any user can add a contact.”

// update() { return true; } → “Yes, any user can edit a contact.”

// remove() { return true; } → “Yes, any user can delete a contact.”

// So anyone who visits the app can open the browser console and run:

// Contacts.remove({});


// and delete everything, because the server said “always OK.”

// 3️⃣ Why use it?

// For a quick demo or learning, it’s convenient: you can try adding/editing from the browser without extra code.

// 4️⃣ Why not in real apps?

// No security: strangers can change or delete all contacts.

// No checks: no validation of the data.

// 5️⃣ The safe way

// Instead of allow, you usually:

// Meteor.methods({
//   'contacts.insert'(contact) {
//     if (!this.userId) throw new Meteor.Error('Not logged in');
//     Contacts.insert({ ...contact, owner: this.userId });
//   }
// });


// Then on the client you call:

// Meteor.call('contacts.insert', { name: 'Rishi', email: 'r@example.com' });


// Here only logged-in users can add contacts, and you can validate the data.

// In one sentence:
// Contacts.allow({…}) tells the server, “Let the client change the database directly.”
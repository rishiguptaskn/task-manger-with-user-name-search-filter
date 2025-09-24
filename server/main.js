import { Meteor } from 'meteor/meteor';
import { Contacts } from '/imports/api/contacts';


// 1️⃣ Publish the collection so clients can subscribe
Meteor.publish('contacts', function () {
  return Contacts.find();
});


// 2️⃣ Server startup: insert initial records if collection is empty
Meteor.startup(async () => {
  const count = await Contacts.find().countAsync();

  if (count === 0) {
    await Contacts.insertAsync({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9998887777'
    });

    await Contacts.insertAsync({
      name: 'Alice Lee',
      email: 'alice@work.com',
      phone: '8887776666'
    });

    await Contacts.insertAsync({
      name: 'Bob Smith',
      email: 'bob@gmail.com',
      phone: '7776665555'
    });

    console.log('Initial contacts added to the database.');
  }
});

const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number
});

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);

async function insertOne(name, age, gender, salary) {
    const doc1 = new Person({
        name: name,
        age: age,
        gender: gender,
        salary: salary
    });

    const savedDoc = await doc1.save();
    console.log('One document inserted');
    return savedDoc;
}

async function insertMany(persons) {
    const manypersons = persons && persons.length ? persons : [
        { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
        { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
        { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
        { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
    ];

    const result = await Person.insertMany(manypersons);
    console.log('Many documents inserted');
    return result;
}

async function findAll() {
    const docs = await Person.find({})
        .sort({ salary: 1 })
        .select('name salary age')
        .limit(100);
    return docs;
}

async function findFemalesOver30() {
    const docs = await Person.find({
        gender: 'Female',
        age: { $gte: 30 }
    })
    .sort({ salary: 1 })
    .select('name salary age')
    .limit(10);
    return docs;
}

async function countDocuments() {
    return await Person.countDocuments();
}

async function deleteManyPersons(condition = { age: { $gte: 45 } }) {
    const result = await Person.deleteMany(condition);
    console.log("Deleted documents:", result);
    return result;
}

async function updateManyPersons(filter = { gender: "Female" }, update = { salary: 5555 }) {
    const result = await Person.updateMany(filter, update);
    console.log("Update successful", result);
    return result;
}

module.exports = {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
};
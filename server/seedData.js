const mongoose = require('mongoose');
const Workout = require('./models/Workout');
const Measurement = require('./models/Measurement');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fitness-tracker');
    console.log('Connected to MongoDB for seeding');

    // Clear existing data
    await Workout.deleteMany({});
    await Measurement.deleteMany({});
    console.log('Cleared existing data');

    // Sample workouts
    const sampleWorkouts = [
      {
        title: "CrossFit Strength Foundation",
        type: "strength",
        description: "Build strength for CrossFit movements",
        exercises: [
          {
            name: "Back Squat",
            sets: 5,
            reps: "5",
            weight: "bodyweight + 50 lbs",
            completed: false,
            notes: ""
          },
          {
            name: "Deadlift",
            sets: 3,
            reps: "8",
            weight: "135 lbs",
            completed: false,
            notes: ""
          },
          {
            name: "Pull-ups",
            sets: 3,
            reps: "AMRAP",
            weight: "bodyweight",
            completed: false,
            notes: ""
          }
        ],
        date: new Date(),
        completed: false
      },
      {
        title: "5K Training Run",
        type: "running",
        description: "Structured running plan for 5K improvement",
        exercises: [
          {
            name: "Warm-up Jog",
            sets: 1,
            duration: "10 minutes",
            completed: false,
            notes: ""
          },
          {
            name: "Interval Training",
            sets: 5,
            reps: "400m",
            duration: "90 seconds rest between",
            completed: false,
            notes: ""
          },
          {
            name: "Cool-down Walk",
            sets: 1,
            duration: "5 minutes",
            completed: false,
            notes: ""
          }
        ],
        date: new Date(Date.now() - 86400000), // Yesterday
        completed: true
      },
      {
        title: "Upper Body Strength",
        type: "strength",
        description: "Focus on upper body development",
        exercises: [
          {
            name: "Push-ups",
            sets: 4,
            reps: "15",
            weight: "bodyweight",
            completed: true,
            notes: "Felt strong today"
          },
          {
            name: "Overhead Press",
            sets: 4,
            reps: "8",
            weight: "65 lbs",
            completed: true,
            notes: "Good form maintained"
          }
        ],
        date: new Date(Date.now() - 172800000), // 2 days ago
        completed: true
      }
    ];

    // Sample measurements
    const sampleMeasurements = [
      {
        type: "weight",
        name: "Body Weight",
        value: "175",
        unit: "lbs",
        date: new Date(),
        notes: "Morning weight"
      },
      {
        type: "max_lift",
        name: "Deadlift 1RM",
        value: "225",
        unit: "lbs",
        date: new Date(Date.now() - 604800000), // 1 week ago
        notes: "New personal record!"
      },
      {
        type: "run_time",
        name: "5K Time",
        value: "24:30",
        unit: "minutes",
        date: new Date(Date.now() - 1209600000), // 2 weeks ago
        notes: "Good pace, felt comfortable"
      },
      {
        type: "benchmark",
        name: "Fran",
        value: "12:45",
        unit: "minutes",
        date: new Date(Date.now() - 1814400000), // 3 weeks ago
        notes: "21-15-9 Thrusters (95lbs) and Pull-ups"
      }
    ];

    // Insert sample data
    const workouts = await Workout.insertMany(sampleWorkouts);
    const measurements = await Measurement.insertMany(sampleMeasurements);

    console.log(`Inserted ${workouts.length} workouts`);
    console.log(`Inserted ${measurements.length} measurements`);
    console.log('Seed data inserted successfully!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  seedData();
}

module.exports = seedData;

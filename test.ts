type CreateCarDTO = {
  make: string;
  model: string;
  year: number;
};

// ++++++++++++++++++++++++++++++=+++++++++++++++++++++++++++++++

type ResponseCarDTO = {
  message: string;
  chassisNumber: string;
};

// ++++++++++++++++++++++++++++++=+++++++++++++++++++++++++++++++

class Car {
  make: string;
  model: string;
  year: number;
  chassisNumber: string;

  constructor({ make, model, year }: CreateCarDTO) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.chassisNumber = "" + Math.random().toString(36).substr(2, 9); // Generate a random chassis number
  }
}

// ++++++++++++++++++++++++++++++=+++++++++++++++++++++++++++++++

const myCarData: CreateCarDTO = {
  make: "Toyota",
  model: "Corolla",
  year: 2020,
};

const myCar = new Car(myCarData);

console.log("Car created:", myCar);

console.log('hii');
class Car{
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;

  constructor(carDetails){
   this.#brand = carDetails.brand;
   this.#model = carDetails.model;
  }

  displayInfo(){
    const trunkDetails = this.isTrunkOpen ? 'open' : 'close';
  console.log(`${this.#brand} ${this.#model} Speed: ${this.speed} km/h Trunk:${trunkDetails}`);
  }

  go(){
    if(!this.isTrunkOpen){
     this.speed += 5;
    }
    if(this.speed > 200){
     this.speed = 200;
    }
  }

  break(){
    this.speed -= 5;
    //limit the speed
    if(this.speed < 0){
    this.speed = 0;
    }
  }

  openTrunk(){
    if(this.speed === 0){
      this.isTrunkOpen = true;
    }
  }

  closeTrunk(){
    this.isTrunkOpen = false;
  }
};

class RaceCar extends Car {
  acceleration;
  constructor(carDetails){
    super(carDetails);
    this.acceleration = carDetails.acceleration;
  }
  go(){
     this.speed += this.acceleration;
    if(this.speed > 300){
     this.speed = 300;
    }
  }

  openTrunk(){
    console.log('Race cars do not have trunks');
  }
  closeTrunk(){
    console.log('Race cars do not have trunks');
  }
 
}

const car1 = new Car({ brand: 'Toyota', model:'Corolla'});

console.log(car1);

const car2 = new Car({brand: 'Tesla', model:'Model 3'});

const car3 = new RaceCar({brand: 'Mclaren', model:'F1', acceleration: 20});

console.log(car2);

car1.openTrunk();
car1.displayInfo();
car1.go();
car1.displayInfo();
car1.closeTrunk();
car1.go();
car1.displayInfo();
car1.openTrunk();
car1.displayInfo();

console.log(car3.isTrunkOpen);
car3.displayInfo();
car3.openTrunk();
car3.go();
car3.go();
car3.go();
car3.displayInfo();
car3.break();
car3.displayInfo();





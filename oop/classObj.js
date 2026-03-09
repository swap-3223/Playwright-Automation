class car{
    constructor(type){
        console.log(this.type = type)
    }
    color(){
        console.log("car color is red")
    }

    name(carName){
        console.log(this.carName = carName)
    }
}

class carDetail extends car{
    constructor(type){
        super(type)
    }    
    
    speed(){
        console.log("car speed is 150 km/hr")
    }
}

let swift = new carDetail("sedan");

swift.color()
swift.speed()
swift.name("swift dzire")

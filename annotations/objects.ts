// Object annotations
// Example
const profile = {
  name: "Prashant Kumar Singh",
  age: 34,
  coords: {
    lat: 0,
    lng: 15,
  },
  address: {
    village: "Morsand",
    post: "M.Morsand",
    policeStation: "Runnisaidpur",
    pin: 843328,
    landMark: "Panchayat Bhavan",
    area: "Runnisaidpur",
    district: "sitamarhi",
    state: "Bihar",
    contact: 9594096,
  },
  setAge(age: number) {
    this.age = age;
  },
};

// finding age with destructure

const { age }: { age: number } = profile;
const {
  coords: { lat, lng },
}: { coords: { lat: number; lng: number } } = profile;
const {
  address: { contact, pin, village },
}: { address: { village: string; pin: number; contact: number } } = profile;

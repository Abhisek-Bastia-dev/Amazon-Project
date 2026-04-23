import { Product, Clothing, Appliances } from "../../data/products.js";

describe('test suite: Product',() => {
  let product;
  beforeEach(() => {

    product = new Product({
  id: "lap-001",
  image: "images/products/asus-rog.jpg",
  name: "ASUS ROG Strix G16 Gaming Laptop",
  rating: {
    stars: 4.5,
    count: 2100
  },
  priceCents: 149999,
  keywords: [
    "gaming",
    "laptop",
    "electronics"
  ]
  });

  });

  it('has the correct properties',() => {
    expect(product.id).toEqual('lap-001');
    expect(product.image).toEqual("images/products/asus-rog.jpg");
    expect(product.name).toEqual('ASUS ROG Strix G16 Gaming Laptop');
    expect(product.rating).toEqual({
      stars:4.5,
      count: 2100
    });
    expect(product.priceCents).toEqual(149999);
  });

  it('gets the stars Url ()',() => {
    expect(product.getStarUrl()).toEqual(`images/ratings/rating-45.png`);
    expect(product.getPrice()).toEqual('$1499.99');
  });
  
  it('does not display any extra info',() => {
    expect(product.extraInfoHTML()).toEqual('');
  });

});

describe('test suite: Clothing',() => {
  let clothing;
  beforeEach(() => {
    clothing = new Clothing({
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56
    },
    priceCents: 799,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  });
  });

  it('has the correct properties',() => {
    expect(clothing.id).toEqual('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
    expect(clothing.image).toEqual('images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg');
    expect(clothing.name).toEqual('Adults Plain Cotton T-Shirt - 2 Pack');
    expect(clothing.rating).toEqual({
      stars: 4.5,
      count: 56
      });
    expect(clothing.priceCents).toEqual(799);
  });

   it('gets the stars Url ()',() => {
    expect(clothing.getStarUrl()).toEqual(`images/ratings/rating-45.png`);
    expect(clothing.getPrice()).toEqual('$7.99');
  });

  it('display size chart info',() => {
    expect(clothing.extraInfoHTML()).toEqual(`<a href="images/clothing-size-chart.png" target="_blank">Size Chart</a>`);
    expect(clothing.extraInfoHTML()).toContain('Size Chart');
  });

});


describe('test suite: Appliance',() => {
  let appliance;
  beforeEach(() => {
    appliance = new Appliances({
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197
    },
    priceCents: 1899,
    keywords: [
      "toaster",
      "kitchen",
      "appliances"
    ],
    type:"appliance",
    instructionsLink:"images/appliance-instructions.png",
    warrantyLink:"images/appliance-warranty.png"
  });
  });

  it('has the correct properties',() => {
    expect(appliance.id).toEqual('54e0eccd-8f36-462b-b68a-8182611d9add');
    expect(appliance.image).toEqual('images/products/black-2-slot-toaster.jpg');
    expect(appliance.name).toEqual('2 Slot Toaster - Black');
    expect(appliance.rating).toEqual({
      stars: 5,
      count:2197
      });
    expect(appliance.priceCents).toEqual(1899);
  });

   it('gets the stars Url ()',() => {
    expect(appliance.getStarUrl()).toEqual(`images/ratings/rating-50.png`);
    expect(appliance.getPrice()).toEqual('$18.99');
  });

  it('display size chart info',() => {
    expect(appliance.extraInfoHTML()).toContain(`<a href="${appliance.instructionsLink}" target="_blank">Instructions</a>`);
    expect(appliance.extraInfoHTML()).toContain('Instructions');

    expect(appliance.extraInfoHTML()).toContain(`
    <a href="${appliance.warrantyLink}" target="_blank">Warranty</a>`);
    expect(appliance.extraInfoHTML()).toContain('Warranty');
  });
});


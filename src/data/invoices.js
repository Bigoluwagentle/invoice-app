const invoicesData = [
  {
    id: "RT3080",
    createdAt: "2021-08-18",
    paymentDue: "2021-08-19",
    description: "Re-branding",
    paymentTerms: 1,
    clientName: "Jensen Huang",
    clientEmail: "jensenh@mail.com",
    status: "paid",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom"
    },
    clientAddress: {
      street: "106 Kendell Street",
      city: "Sharrington",
      postCode: "NR24 5WQ",
      country: "United Kingdom"
    },
    items: [
      { name: "Brand Guidelines", quantity: 1, price: 1800.9, total: 1800.9 }
    ],
    total: 1800.9
  },
  {
    id: "XM9141",
    createdAt: "2021-08-21",
    paymentDue: "2021-09-20",
    description: "Graphic Design",
    paymentTerms: 30,
    clientName: "Alex Grim",
    clientEmail: "alexgrim@mail.com",
    status: "pending",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom"
    },
    clientAddress: {
      street: "84 Church Way",
      city: "Bradford",
      postCode: "BD1 9PB",
      country: "United Kingdom"
    },
    items: [
      { name: "Banner Design", quantity: 1, price: 156.0, total: 156.0 },
      { name: "Email Design", quantity: 2, price: 200.0, total: 400.0 }
    ],
    total: 556.0
  },
  {
    id: "RG0314",
    createdAt: "2021-09-24",
    paymentDue: "2021-10-01",
    description: "Website Redesign",
    paymentTerms: 7,
    clientName: "John Morrison",
    clientEmail: "jm@myco.com",
    status: "paid",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom"
    },
    clientAddress: {
      street: "79 Dover Road",
      city: "Westhall",
      postCode: "IP19 3PF",
      country: "United Kingdom"
    },
    items: [
      { name: "Website Redesign", quantity: 1, price: 14002.33, total: 14002.33 }
    ],
    total: 14002.33
  },
  {
    id: "AA1449",
    createdAt: "2021-10-01",
    paymentDue: "2021-10-14",
    description: "UI UX Design",
    paymentTerms: 14,
    clientName: "Alysa Werner",
    clientEmail: "awerner@mail.com",
    status: "pending",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom"
    },
    clientAddress: {
      street: "63 Warwick Road",
      city: "Carlisle",
      postCode: "CA20 2TG",
      country: "United Kingdom"
    },
    items: [
      { name: "UI Design", quantity: 1, price: 400.0, total: 400.0 },
      { name: "UX Research", quantity: 1, price: 1000.0, total: 1000.0 }
    ],
    total: 1400.0
  },
  {
    id: "TY9141",
    createdAt: "2021-10-07",
    paymentDue: "2021-10-12",
    description: "Logo Concept",
    paymentTerms: 5,
    clientName: "James Collins",
    clientEmail: "jamescollins@me.com",
    status: "draft",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom"
    },
    clientAddress: {
      street: "3 Butler Road",
      city: "Hackney",
      postCode: "E8 3GH",
      country: "United Kingdom"
    },
    items: [
      { name: "Logo Concept", quantity: 1, price: 102.04, total: 102.04 }
    ],
    total: 102.04
  }
];

export default invoicesData;
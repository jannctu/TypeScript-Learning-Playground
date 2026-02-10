type Order = {
    id: string;
    status: "paid " | "unpaid";
    note?: string;
};

interface OrderI {
    id: string;
    status: "paid " | "unpaid";
    note?: string;
}

type Profile = {
    name: string;
    email?: string;
    phone: string | null;
}; 

const order: Order = {
    id: "ORD-1",
    status: "paid "
};

const profile1: Profile = {
    name: "Jan",
    phone: null
};

const profile2: Profile = {
    name: "Jan",
    email: "jan@example.com",
    phone: null
};

console.log(order);
console.log(profile1);
console.log(profile2);
// პროგრამა ითვლის მიტანის საფასურს
// წესები: 50 ლარი ან მეტი შეკვეთა ან წევრობა = უფასო მიტანა. სხვა შემთხვევაში თითო კილომეტრი ღირს 3 ლარი.

// მონაცემები
const orderToal = 49;
const distance = 5;
const isMember = false;

// გამოთვლა
const distanceFee = distance * 3;

// გადაწყვეტილება
const freeDelivery = orderToal >= 50 || isMember;

// შედეგი
if (freeDelivery) {
    console.log(`გეკუთვნით უფასო მიტანის სერვისი`);
}else{
    console.log(`მიტანის საფასურია ${distanceFee} ლარი`);
}
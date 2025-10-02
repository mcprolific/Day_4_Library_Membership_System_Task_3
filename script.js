
// Create an object `member` with properties: `name`, `membershipType` (`basic`, `premium`), and `borrowedBooks` (array) 

let member = {
  name: "Saka Idris",
  membershipType: "gold", 
  borrowedBooks: [],

  // Add a method `borrowBook(book)` that pushes a book into `borrowedBooks`  

  borrowBook: function (book) {
    this.borrowedBooks.push(book);
    console.log(`${this.name} borrowed "${book}"`);
  },

  // Add a method `getBorrowedCount()` that returns how many books the member has borrowed

  getBorrowedCount: function () {
    return this.borrowedBooks.length;
  },

  // Add a method `getMembershipInfo()` that returns a message based on membership type

  getMembershipInfo: function () {
    if (this.membershipType === "basic") {
      return `${this.name} has a Basic Membership (max 3 books).`;
    } else if (this.membershipType === "premium") {
      return `${this.name} has a Premium Membership (unlimited books).`;
    } else {
      return `Unknown membership type.`;
    }
  }
};


// To show my outup
console.log(member.getMembershipInfo());  

member.borrowBook("Ijapa and Yoyinbo");
member.borrowBook("2025");
member.borrowBook("Return of Dog");

console.log(`Total Borrowed: ${member.getBorrowedCount()}`);
console.log(`Books borrowed: ${member.borrowedBooks.join(", ")}`);

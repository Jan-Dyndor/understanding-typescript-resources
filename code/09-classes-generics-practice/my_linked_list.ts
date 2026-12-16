export {};

class ListNode<T> {
  // Link to the next node that is optional ? because we might not have it
  next?: ListNode<T>;
  constructor(public value: T) {}
}

class LinkedList<T> {
  // the head , starting element
  private root?: ListNode<T>; // first node
  private tail?: ListNode<T>; // the last node
  private length = 0;

  //   add(value: T) {
  //     const node = new ListNode(value);
  //     if (!this.root) {
  //       this.root = node;
  //     } else {
  //       let current_node = this.root;
  //       while (current_node.next) {
  //         // if the next in ListNode object is undefined thats false and this is the last element, if not we loop more
  //         current_node = current_node.next;
  //       } // this lloop gives the last node
  //       current_node.next = node; // assigne the next node to the last one
  //     }
  //     this.length++;
  //   }
  //! easier add method
  add(value: T) {
    const node = new ListNode(value);
    if (!this.root || !this.tail) {
      this.root = node;
      this.tail = node; // if the first node is set we set it as well as the last node!
    } else {
      this.tail!.next = node; // I add ! so i knwo it will not be undefined
      this.tail = node;
    }
    this.length++;
  }

  // ! Inforamtion getting about LinkedList

  getNumberOfElements() {
    return this.length;
  }

  //   get length_list() { // different as getter
  //     return this.length;
  //   }

  print() {
    let current_node = this.root;
    const arr: Array<T> = [];
    while (current_node) {
      arr.push(current_node.value);
      current_node = current_node.next;
    }
    return arr;
  }
}
const nameList = new LinkedList<string>();

const numberList = new LinkedList<number>();
numberList.add(1);
numberList.add(2);
numberList.add(3);
numberList.add(4);
console.log("Nuber of elements: ", numberList.getNumberOfElements());
const numbersArray = numberList.print();
console.log("Linked List elements ", numbersArray);

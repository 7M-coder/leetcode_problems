/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */
class ListNode {
     val: number
     next: ListNode | null
     constructor(val?: number, next?: ListNode | null) {
         this.val = (val===undefined ? 0 : val)
         this.next = (next===undefined ? null : next)
     }
}

const node1: ListNode = new ListNode(2)
const node2: ListNode = new ListNode(4, node1)
const head1: ListNode = new ListNode(3, node2)

const node3: ListNode = new ListNode(5)
const node4: ListNode = new ListNode(6, node3)
const head2: ListNode = new ListNode(4, node4)
function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const calculateLinkTotal = (list: ListNode): string => {
    let total:string = '';
    let pointer: ListNode | null = list
    while (pointer?.val != null) {
      total += pointer.val
      pointer = pointer.next
    }
    return total
  }

  console.log(calculateLinkTotal(head1), calculateLinkTotal(head2))
  const total: string = String(Number(calculateLinkTotal(head1)) + Number(calculateLinkTotal(head2)))

  console.log(total.split(""))
  const resultList: ListNode = total.split("").reduce((acc, current, index): ListNode => {
    new ListNode(Number(current), acc) // this is not saved and removed after the round
    return acc
  }, new ListNode(Number(total[0])))

  console.log(resultList)

};
addTwoNumbers(head1, head2)

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

class AVLTree {
    constructor() { this.root = null; }

    height(node) { return node ? node.height : 0; }
    max(a,b) { return (a > b) ? a : b; }

    rightRotate(y) {
        let x = y.left;
        let T2 = x.right;
        x.right = y;
        y.left = T2;
        y.height = this.max(this.height(y.left), this.height(y.right)) + 1;
        x.height = this.max(this.height(x.left), this.height(x.right)) + 1;
        return x;
    }

    leftRotate(x) {
        let y = x.right;
        let T2 = y.left;
        y.left = x;
        x.right = T2;
        x.height = this.max(this.height(x.left), this.height(x.right)) + 1;
        y.height = this.max(this.height(y.left), this.height(y.right)) + 1;
        return y;
    }

    getBalance(node) { return node ? this.height(node.left) - this.height(node.right) : 0; }

    insertNode(node, data) {
        if (!node) return new Node(data);
        if (data < node.data) node.left = this.insertNode(node.left, data);
        else if (data > node.data) node.right = this.insertNode(node.right, data);
        else return node;

        node.height = 1 + this.max(this.height(node.left), this.height(node.right));
        let balance = this.getBalance(node);

        if (balance > 1 && data < node.left.data) return this.rightRotate(node);
        if (balance < -1 && data > node.right.data) return this.leftRotate(node);
        if (balance > 1 && data > node.left.data) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }
        if (balance < -1 && data < node.right.data) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }
        return node;
    }

    minValueNode(node) {
        let current = node;
        while (current.left) current = current.left;
        return current;
    }

    deleteNode(node, data) {
        if (!node) return node;
        if (data < node.data) node.left = this.deleteNode(node.left, data);
        else if (data > node.data) node.right = this.deleteNode(node.right, data);
        else {
            if (!node.left || !node.right) node = node.left ? node.left : node.right;
            else {
                let temp = this.minValueNode(node.right);
                node.data = temp.data;
                node.right = this.deleteNode(node.right, temp.data);
            }
        }
        if (!node) return node;

        node.height = 1 + this.max(this.height(node.left), this.height(node.right));
        let balance = this.getBalance(node);

        if (balance > 1 && this.getBalance(node.left) >= 0) return this.rightRotate(node);
        if (balance > 1 && this.getBalance(node.left) < 0) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }
        if (balance < -1 && this.getBalance(node.right) <= 0) return this.leftRotate(node);
        if (balance < -1 && this.getBalance(node.right) > 0) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }
        return node;
    }

    inorder(node, res=[]) { if (node) { this.inorder(node.left,res); res.push(node.data); this.inorder(node.right,res); } return res; }
    preorder(node, res=[]) { if (node) { res.push(node.data); this.preorder(node.left,res); this.preorder(node.right,res); } return res; }
    postorder(node, res=[]) { if (node) { this.postorder(node.left,res); this.postorder(node.right,res); res.push(node.data); } return res; }

    insert(data) { this.root = this.insertNode(this.root, data); }
    delete(data) { this.root = this.deleteNode(this.root, data); }
    clear() { this.root = null; }
}

let tree = new AVLTree();

function insertNode() {
    let val = parseInt(document.getElementById('nodeValue').value);
    if (!isNaN(val)) tree.insert(val);
    display();
}

function deleteNode() {
    let val = parseInt(document.getElementById('nodeValue').value);
    if (!isNaN(val)) tree.delete(val);
    display();
}

function clearTree() {
    tree.clear();
    display();
}

function display() {
    document.getElementById('inorder').innerText = tree.inorder(tree.root).join(', ');
    document.getElementById('preorder').innerText = tree.preorder(tree.root).join(', ');
    document.getElementById('postorder').innerText = tree.postorder(tree.root).join(', ');

    let div = document.getElementById('tree');
    div.innerHTML = '';

    function render(node, container) {
        if (!node) return;
        let nDiv = document.createElement('div');
        nDiv.className = 'node';
        nDiv.innerText = node.data;
        container.appendChild(nDiv);

        let childrenDiv = document.createElement('div');
        childrenDiv.style.display = 'flex';
        childrenDiv.style.justifyContent = 'center';
        nDiv.appendChild(childrenDiv);

        render(node.left, childrenDiv);
        render(node.right, childrenDiv);
    }

    render(tree.root, div);
}
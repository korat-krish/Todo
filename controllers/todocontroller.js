// let data = [];

// const defaultpage = (req, res) => {
//     res.render('index', { data });
// };

// const addtodo = (req, res) => {
//     data.push({
//         id: Math.floor(Math.random() * 1000),
//         todo: req.body.todo,
//         category : req.body.catagory,
//         time : new Date().toLocaleString()
//     });
//     res.redirect('/');
// };

// const edittodo = (req, res) => {
//     const todo = data.find(t => t.id == req.params.id);
//     res.render('index', { data, editTodo: todo });
// };

// const update = (req, res) => {
//     const id = req.params.id;
//     data = data.map(t => {
//         if (t.id == id) {
//             t.todo = req.body.todo;
//             t.category = req.body.category;
//         }
//         return t;
//     });

//     res.redirect('/');
// };

// const deletetodo = (req,res)=>{
//     const {id} = req.params;
//     const newdata = data.filter((ele)=>{
//         return ele.id != id;
//     });
//     data = newdata;
//     res.redirect('/');
// }

// module.exports = { defaultpage, addtodo, edittodo, update ,deletetodo};
let data = [];

const defaultpage = (req, res) => {
    res.render('index', { data, editTodo: null });
};

const addtodo = (req, res) => {
    data.push({
        id: Math.floor(Math.random() * 100000),
        todo: req.body.todo,
        category: req.body.category,
        time: new Date().toLocaleString()
    });

    res.redirect('/');
};

const edittodo = (req, res) => {
    const todo = data.find(t => t.id == req.params.id);
    res.render('index', { data, editTodo: todo });
};

const update = (req, res) => {
    const id = req.params.id;

    data = data.map(t => {
        if (t.id == id) {
            t.todo = req.body.todo;
            t.category = req.body.category;
        }
        return t;
    });

    res.redirect('/');
};

const deletetodo = (req, res) => {
    data = data.filter(t => t.id != req.params.id);
    res.redirect('/');
};

module.exports = { defaultpage, addtodo, edittodo, update, deletetodo };

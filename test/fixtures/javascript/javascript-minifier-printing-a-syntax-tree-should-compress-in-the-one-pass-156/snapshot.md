## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] function[16,24] name[25,28] ([28,29] name[29,30] )[30,31] {[32,33] name[34,35] .[35,36] name[36,37] ([37,38] name[38,39] )[39,40] }[41,42] function[43,51] name[52,56] ([56,57] )[57,58] {[59,60] name[61,62] .[62,63] name[63,64] ([64,65] )[65,66] }[67,68] return[69,75] {[76,77] name[78,81] ,[81,82] name[83,87] }[88,89] }[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body: FunctionDeclaration[0,91]
    id: Identifier[9,10] name="m"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,91]
      body[0]: FunctionDeclaration[16,42]
        id: Identifier[25,28] name="add"
        params: Identifier[29,30] name="a"
        body: BlockStatement[32,42]
          body: ExpressionStatement[34,40]
            expression: CallExpression[34,40]
              callee: MemberExpression[34,37]
                object: Identifier[34,35] name="o"
                property: Identifier[36,37] name="x"
              arguments: Identifier[38,39] name="a"
      body[1]: FunctionDeclaration[43,68]
        id: Identifier[52,56] name="stop"
        body: BlockStatement[59,68]
          body: ExpressionStatement[61,66]
            expression: CallExpression[61,66]
              callee: MemberExpression[61,64]
                object: Identifier[61,62] name="o"
                property: Identifier[63,64] name="y"
      body[2]: ReturnStatement[69,89]
        argument: ObjectExpression[76,89]
          properties[0]: Property[78,81] shorthand kind="init"
            key: Identifier[78,81] name="add"
            value: Identifier[78,81] name="add"
          properties[1]: Property[83,87] shorthand kind="init"
            key: Identifier[83,87] name="stop"
            value: Identifier[83,87] name="stop"
```

## prints {"mode":"beautify"}: code

```
function m(o) {
  function add(a) {
    o.x(a);
  }
  function stop() {
    o.y();
  }
  return { add: add, stop: stop };
}
```

## prints {"mode":"minify"}: code

```
function m(o){function add(a){o.x(a)}function stop(){o.y()}return{add:add,stop:stop}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(o){return{add:function(n){o.x(n)},stop:function(){o.y()}}}
```

## prints {"mode":"copy"}: code

```
function m(o) { function add(a) { o.x(a) } function stop() { o.y() } return { add, stop } }
```

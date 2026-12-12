## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] num[21,22] ;[22,23] function[23,31] name[32,33] ([33,34] )[34,35] {[35,36] return[36,42] name[43,44] }[44,45] return[45,51] name[52,53] ([53,54] )[54,55] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: VariableDeclaration[13,23] kind="const"
        declarations: VariableDeclarator[19,22]
          id: Identifier[19,20] name="x"
          init: Literal[21,22] value=2 raw="2"
      body[1]: FunctionDeclaration[23,45]
        id: Identifier[32,33] name="g"
        body: BlockStatement[35,45]
          body: ReturnStatement[36,44]
            argument: Identifier[43,44] name="x"
      body[2]: ReturnStatement[45,55]
        argument: CallExpression[52,55]
          callee: Identifier[52,53] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const x = 2;
  function g() {
    return x;
  }
  return g();
}
```

## prints {"mode":"minify"}: code

```
function f(){const x=2;function g(){return x}return g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return 2}
```

## prints {"mode":"copy"}: code

```
function f(){const x=2;function g(){return x}return g()}
```

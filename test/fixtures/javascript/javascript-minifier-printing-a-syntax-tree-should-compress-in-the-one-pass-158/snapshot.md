## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,28] =[29,30] num[31,32] ;[32,33] return[34,40] {[41,42] name[43,52] }[53,54] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,56]
      body[0]: VariableDeclaration[15,33] kind="var"
        declarations: VariableDeclarator[19,32]
          id: Identifier[19,28] name="__proto__"
          init: Literal[31,32] value=1 raw="1"
      body[1]: ReturnStatement[34,54]
        argument: ObjectExpression[41,54]
          properties: Property[43,52] shorthand kind="init"
            key: Identifier[43,52] name="__proto__"
            value: Identifier[43,52] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
function m() {
  var __proto__ = 1;
  return { ["__proto__"]: __proto__ };
}
```

## prints {"mode":"minify"}: code

```
function m(){var __proto__=1;return{["__proto__"]:__proto__}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){return{["__proto__"]:1}}
```

## prints {"mode":"copy"}: code

```
function m() { var __proto__ = 1; return { __proto__ } }
```

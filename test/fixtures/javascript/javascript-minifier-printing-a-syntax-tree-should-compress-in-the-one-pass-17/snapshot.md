## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] num[24,25] ;[25,26] var[27,30] name[31,32] =[33,34] num[35,36] ;[36,37] return[38,44] void[45,49] num[50,51] }[52,53] name[54,55] ([55,56] name[56,65] )[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body[0]: VariableDeclaration[14,26] kind="const"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="b"
          init: Literal[24,25] value=2 raw="2"
      body[1]: VariableDeclaration[27,37] kind="var"
        declarations: VariableDeclarator[31,36]
          id: Identifier[31,32] name="u"
          init: Literal[35,36] value=1 raw="1"
      body[2]: ReturnStatement[38,51]
        argument: UnaryExpression[45,51] prefix operator="void"
          argument: Literal[50,51] value=0 raw="0"
  body[1]: ExpressionStatement[54,66]
    expression: CallExpression[54,66]
      callee: Identifier[54,55] name="f"
      arguments: Identifier[56,65] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const b = 2;
  var u = 1;
  return void 0;
}
f(undefined);
```

## prints {"mode":"minify"}: code

```
function f(){const b=2;var u=1;return void 0}f(undefined);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){}f(void 0);
```

## prints {"mode":"copy"}: code

```
function f(){ const b = 2; var u = 1; return void 0 } f(undefined)
```

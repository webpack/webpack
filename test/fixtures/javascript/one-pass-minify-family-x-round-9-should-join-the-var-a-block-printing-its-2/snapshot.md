## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] {[23,24] var[24,27] name[28,29] =[29,30] name[30,31] ;[31,32] name[32,33] ([33,34] name[34,35] )[35,36] }[36,37] var[37,40] name[41,42] =[42,43] name[43,44] ([44,45] )[45,46] ;[46,47] return[47,53] [[53,54] name[54,55] ,[55,56] name[56,57] ,[57,58] name[58,59] ][59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,61]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: BlockStatement[23,37]
        body[0]: VariableDeclaration[24,32] kind="var"
          declarations: VariableDeclarator[28,31]
            id: Identifier[28,29] name="b"
            init: Identifier[30,31] name="a"
        body[1]: ExpressionStatement[32,36]
          expression: CallExpression[32,36]
            callee: Identifier[32,33] name="h"
            arguments: Identifier[34,35] name="b"
      body[2]: VariableDeclaration[37,47] kind="var"
        declarations: VariableDeclarator[41,46]
          id: Identifier[41,42] name="c"
          init: CallExpression[43,46]
            callee: Identifier[43,44] name="k"
      body[3]: ReturnStatement[47,60]
        argument: ArrayExpression[53,60]
          elements[0]: Identifier[54,55] name="a"
          elements[1]: Identifier[56,57] name="b"
          elements[2]: Identifier[58,59] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g();
  {
    var b = a;
    h(b);
  }
  var c = k();
  return [a, b, c];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g();{var b=a;h(b)}var c=k();return[a,b,c]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var a=g();return h(a),[a,a,k()]}
```

## prints {"mode":"copy"}: code

```
function f(){var a=g();{var b=a;h(b)}var c=k();return[a,b,c]}
```

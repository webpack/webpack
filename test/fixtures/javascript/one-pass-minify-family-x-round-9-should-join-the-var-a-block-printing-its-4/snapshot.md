## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] comment[23,30|25,28|23,25]/* {[30,31] var[31,34] name[35,36] =[36,37] name[37,38] ([38,39] name[39,40] )[40,41] ;[41,42] name[42,43] ([43,44] name[44,45] )[45,46] }[46,47] return[47,53] [[53,54] name[54,55] ,[55,56] name[56,57] ][57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,59]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: BlockStatement[30,47]
        body[0]: VariableDeclaration[31,42] kind="var"
          declarations: VariableDeclarator[35,41]
            id: Identifier[35,36] name="b"
            init: CallExpression[37,41]
              callee: Identifier[37,38] name="h"
              arguments: Identifier[39,40] name="a"
        body[1]: ExpressionStatement[42,46]
          expression: CallExpression[42,46]
            callee: Identifier[42,43] name="k"
            arguments: Identifier[44,45] name="b"
      body[2]: ReturnStatement[47,58]
        argument: ArrayExpression[53,58]
          elements[0]: Identifier[54,55] name="a"
          elements[1]: Identifier[56,57] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g();
  {
    var b = h(a);
    k(b);
  }
  return [a, b];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g();{var b=h(a);k(b)}return[a,b]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
function f(){var a=g();/* c */var b=h(a);return k(b),[a,b]}
```

## prints {"mode":"copy"}: code

```
function f(){var a=g();/* c */{var b=h(a);k(b)}return[a,b]}
```

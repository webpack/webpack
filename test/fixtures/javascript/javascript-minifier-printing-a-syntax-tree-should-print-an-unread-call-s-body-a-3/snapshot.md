## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,22] =[22,23] num[23,24] ;[24,25] function[25,33] name[34,35] ([35,36] )[36,37] {[37,38] name[38,45] .[45,46] name[46,49] ([49,50] name[50,51] )[51,52] }[52,53] name[53,60] .[60,61] name[61,64] ([64,65] name[65,66] )[66,67] }[67,68] name[68,69] ([69,70] )[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,10] name="h"
    body: BlockStatement[12,68]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: VariableDeclaration[17,25] kind="var"
        declarations: VariableDeclarator[21,24]
          id: Identifier[21,22] name="v"
          init: Literal[23,24] value=1 raw="1"
      body[2]: FunctionDeclaration[25,53]
        id: Identifier[34,35] name="g"
        body: BlockStatement[37,53]
          body: ExpressionStatement[38,52]
            expression: CallExpression[38,52]
              callee: MemberExpression[38,49]
                object: Identifier[38,45] name="console"
                property: Identifier[46,49] name="log"
              arguments: Identifier[50,51] name="v"
      body[3]: ExpressionStatement[53,67]
        expression: CallExpression[53,67]
          callee: MemberExpression[53,64]
            object: Identifier[53,60] name="console"
            property: Identifier[61,64] name="log"
          arguments: Identifier[65,66] name="v"
  body[1]: ExpressionStatement[68,71]
    expression: CallExpression[68,71]
      callee: Identifier[68,69] name="h"
```

## prints {"mode":"beautify"}: code

```
function h() {
  g();
  var v = 1;
  function g() {
    console.log(v);
  }
  console.log(v);
}
h();
```

## prints {"mode":"minify"}: code

```
function h(){g();var v=1;function g(){console.log(v)}console.log(v)}h();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function h(){console.log(o);var o=1;console.log(o)}h();
```

## prints {"mode":"copy"}: code

```
function h(){g();var v=1;function g(){console.log(v)}console.log(v)}h()
```

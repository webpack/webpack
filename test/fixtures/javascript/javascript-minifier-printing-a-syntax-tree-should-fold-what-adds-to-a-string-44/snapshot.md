## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,22] =[22,23] string[23,27|24,26]="ab" ;[27,28] function[28,36] name[37,38] ([38,39] )[39,40] {[40,41] name[41,42] =[42,43] name[43,44] +/-[44,45] string[45,48|46,47]="y" }[48,49] }[49,50] name[50,51] ([51,52] )[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: VariableDeclaration[17,28] kind="var"
        declarations: VariableDeclarator[21,27]
          id: Identifier[21,22] name="x"
          init: Literal[23,27] value="ab" raw="\"ab\""
      body[2]: FunctionDeclaration[28,49]
        id: Identifier[37,38] name="g"
        body: BlockStatement[40,49]
          body: ExpressionStatement[41,48]
            expression: AssignmentExpression[41,48] operator="="
              left: Identifier[41,42] name="a"
              right: BinaryExpression[43,48] operator="+"
                left: Identifier[43,44] name="x"
                right: Literal[45,48] value="y" raw="\"y\""
  body[1]: ExpressionStatement[50,53]
    expression: CallExpression[50,53]
      callee: Identifier[50,51] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  var x = "ab";
  function g() {
    a = x + "y";
  }
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){g();var x="ab";function g(){a=x+"y"}}f();
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
function f(){g();var x="ab";function g(){a=x+"y"}}f();
```

## prints {"mode":"copy"}: code

```
function f(){g();var x="ab";function g(){a=x+"y"}}f()
```

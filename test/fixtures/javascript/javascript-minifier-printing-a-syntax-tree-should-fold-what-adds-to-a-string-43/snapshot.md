## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,22] =[22,23] string[23,27|24,26]="ab" ;[27,28] function[28,36] name[37,38] ([38,39] )[39,40] {[40,41] name[41,42] =[42,43] [[43,44] name[44,45] ][45,46] +/-[46,47] string[47,49|48,48]="" }[49,50] }[50,51] name[51,52] ([52,53] )[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,51]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: VariableDeclaration[17,28] kind="var"
        declarations: VariableDeclarator[21,27]
          id: Identifier[21,22] name="x"
          init: Literal[23,27] value="ab" raw="\"ab\""
      body[2]: FunctionDeclaration[28,50]
        id: Identifier[37,38] name="g"
        body: BlockStatement[40,50]
          body: ExpressionStatement[41,49]
            expression: AssignmentExpression[41,49] operator="="
              left: Identifier[41,42] name="a"
              right: BinaryExpression[43,49] operator="+"
                left: ArrayExpression[43,46]
                  elements: Identifier[44,45] name="x"
                right: Literal[47,49] raw="\"\""
  body[1]: ExpressionStatement[51,54]
    expression: CallExpression[51,54]
      callee: Identifier[51,52] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  var x = "ab";
  function g() {
    a = [x] + "";
  }
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){g();var x="ab";function g(){a=[x]+""}}f();
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
function f(){g();var x="ab";function g(){a=[x]+""}}f();
```

## prints {"mode":"copy"}: code

```
function f(){g();var x="ab";function g(){a=[x]+""}}f()
```

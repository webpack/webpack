## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,18] name[19,20] ;[20,21] name[22,23] =[24,25] num[26,27] ;[27,28] }[29,30] name[31,32] ([32,33] )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="g"
    body: BlockStatement[13,30]
      body[0]: VariableDeclaration[15,21] kind="let"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="x"
      body[1]: ExpressionStatement[22,28]
        expression: AssignmentExpression[22,27] operator="="
          left: Identifier[22,23] name="x"
          right: Literal[26,27] value=1 raw="1"
  body[1]: ExpressionStatement[31,35]
    expression: CallExpression[31,34]
      callee: Identifier[31,32] name="g"
```

## prints {"mode":"beautify"}: code

```
function g() {
  let x;
  x = 1;
}
g();
```

## prints {"mode":"minify"}: code

```
function g(){let x;x=1}g();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function g(){}g();
```

## prints {"mode":"copy"}: code

```
function g() { let x; x = 1; } g();
```

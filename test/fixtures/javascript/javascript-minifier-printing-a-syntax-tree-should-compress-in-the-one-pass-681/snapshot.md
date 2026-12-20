## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] name[9,13] .[13,14] name[14,20] ([20,21] )[21,22] )[22,23] ;[23,24] name[24,28] .[28,29] name[29,35] =[35,36] name[36,37] ;[37,38] name[38,42] .[42,43] name[43,49] ([49,50] )[50,51] ;[51,52] name[52,53] =[53,54] num[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="abs"
      arguments: CallExpression[9,22]
        callee: MemberExpression[9,20]
          object: Identifier[9,13] name="Math"
          property: Identifier[14,20] name="random"
  body[1]: ExpressionStatement[24,38]
    expression: AssignmentExpression[24,37] operator="="
      left: MemberExpression[24,35]
        object: Identifier[24,28] name="Math"
        property: Identifier[29,35] name="random"
      right: Identifier[36,37] name="g"
  body[2]: ExpressionStatement[38,52]
    expression: CallExpression[38,51]
      callee: MemberExpression[38,49]
        object: Identifier[38,42] name="Math"
        property: Identifier[43,49] name="random"
  body[3]: ExpressionStatement[52,55]
    expression: AssignmentExpression[52,55] operator="="
      left: Identifier[52,53] name="x"
      right: Literal[54,55] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Math.abs(Math.random());
Math.random = g;
Math.random();
x = 1;
```

## prints {"mode":"minify"}: code

```
Math.abs(Math.random());Math.random=g;Math.random();x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Math.abs(Math.random()),Math.random=g,Math.random(),x=1;
```

## prints {"mode":"copy"}: code

```
Math.abs(Math.random());Math.random=g;Math.random();x=1
```

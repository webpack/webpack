## tokenizes: tokens

```
name[0,1] instanceof[2,12] name[13,14] ==/!=/===/!==[14,17] false[17,22] ;[22,23] delete[23,29] name[30,31] ==/!=/===/!==[31,33] true[33,37] ;[37,38] name[38,39] =[39,40] ([40,41] name[41,42] instanceof[43,53] name[54,55] )[55,56] ==/!=/===/!==[56,59] false[59,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="script"
  body[0]: ExpressionStatement[0,23]
    expression: BinaryExpression[0,22] operator="==="
      left: BinaryExpression[0,14] operator="instanceof"
        left: Identifier[0,1] name="a"
        right: Identifier[13,14] name="b"
      right: Literal[17,22] value=false raw="false"
  body[1]: ExpressionStatement[23,38]
    expression: BinaryExpression[23,37] operator="!="
      left: UnaryExpression[23,31] prefix operator="delete"
        argument: Identifier[30,31] name="x"
      right: Literal[33,37] value=true raw="true"
  body[2]: ExpressionStatement[38,64]
    expression: AssignmentExpression[38,64] operator="="
      left: Identifier[38,39] name="x"
      right: BinaryExpression[40,64] operator="==="
        left: BinaryExpression[41,55] operator="instanceof"
          left: Identifier[41,42] name="a"
          right: Identifier[54,55] name="b"
        right: Literal[59,64] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:23)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a instanceof b,delete x,x=!(a instanceof b);
```

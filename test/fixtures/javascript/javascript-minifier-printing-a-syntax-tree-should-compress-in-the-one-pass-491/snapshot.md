## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] ([3,4] name[4,12] )[12,13] ||[13,15] name[15,16] ||[16,18] num[18,19] )[19,20] .[20,21] name[21,29] ([29,30] )[30,31] ;[31,32] name[32,33] =[33,34] ([34,35] num[35,36] ?[36,37] name[37,45] :[45,46] name[46,47] )[47,48] .[48,49] name[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[2,31]
        callee: MemberExpression[2,29]
          object: LogicalExpression[3,19] operator="||"
            left: LogicalExpression[3,16] operator="||"
              left: Identifier[4,12] name="Infinity"
              right: Identifier[15,16] name="a"
            right: Literal[18,19] value=3 raw="3"
          property: Identifier[21,29] name="toString"
  body[1]: ExpressionStatement[32,50]
    expression: AssignmentExpression[32,50] operator="="
      left: Identifier[32,33] name="y"
      right: MemberExpression[34,50]
        object: ConditionalExpression[35,47]
          test: Literal[35,36] value=1 raw="1"
          consequent: Identifier[37,45] name="Infinity"
          alternate: Identifier[46,47] name="a"
        property: Identifier[49,50] name="b"
```

## prints {"mode":"beautify"}: code

```
x = (Infinity || a || 3).toString();
y = (1 ? Infinity : a).b;
```

## prints {"mode":"minify"}: code

```
x=(Infinity||a||3).toString();y=(1?Infinity:a).b;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x="Infinity",y=(1/0).b;
```

## prints {"mode":"copy"}: code

```
x=((Infinity)||a||3).toString();y=(1?Infinity:a).b
```

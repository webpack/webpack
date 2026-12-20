## tokenizes: tokens

```
name[0,1] &&[1,3] ([3,4] num[4,5] &&[5,7] ([7,8] name[8,9] =[9,10] num[10,11] )[11,12] )[12,13] ;[13,14] const[14,19] name[20,21] =[21,22] num[22,23] ;[23,24] name[24,25] &&[25,27] ([27,28] name[28,29] &&[29,31] ([31,32] name[32,33] =[33,34] num[34,35] )[35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: LogicalExpression[0,13] operator="&&"
      left: Identifier[0,1] name="a"
      right: LogicalExpression[4,12] operator="&&"
        left: Literal[4,5] value=1 raw="1"
        right: AssignmentExpression[8,11] operator="="
          left: Identifier[8,9] name="x"
          right: Literal[10,11] value=1 raw="1"
  body[1]: VariableDeclaration[14,24] kind="const"
    declarations: VariableDeclarator[20,23]
      id: Identifier[20,21] name="T"
      init: Literal[22,23] value=1 raw="1"
  body[2]: ExpressionStatement[24,37]
    expression: LogicalExpression[24,37] operator="&&"
      left: Identifier[24,25] name="b"
      right: LogicalExpression[28,36] operator="&&"
        left: Identifier[28,29] name="T"
        right: AssignmentExpression[32,35] operator="="
          left: Identifier[32,33] name="y"
          right: Literal[34,35] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a && (1 && (x = 1));
const T = 1;
b && (T && (y = 1));
```

## prints {"mode":"minify"}: code

```
a&&(1&&(x=1));const T=1;b&&(T&&(y=1));
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a&&(x=1);const T=1;b&&(y=1);
```

## prints {"mode":"copy"}: code

```
a&&(1&&(x=1));const T=1;b&&(T&&(y=1))
```

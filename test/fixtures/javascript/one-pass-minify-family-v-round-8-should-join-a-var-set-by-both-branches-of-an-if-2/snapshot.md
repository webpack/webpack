## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] if[6,8] ([8,9] name[9,10] )[10,11] name[11,12] =[12,13] num[13,14] +/-[14,15] num[15,16] ;[16,17] else[17,21] name[22,23] =[23,24] num[24,25] ;[25,26] name[26,27] ([27,28] name[28,29] ,[29,30] name[30,31] ?[31,32] name[32,33] +/-[33,34] name[34,35] :[35,36] name[36,37] +/-[37,38] name[38,39] )[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: IfStatement[6,26]
    test: Identifier[9,10] name="y"
    consequent: ExpressionStatement[11,17]
      expression: AssignmentExpression[11,16] operator="="
        left: Identifier[11,12] name="x"
        right: BinaryExpression[13,16] operator="+"
          left: Literal[13,14] value=1 raw="1"
          right: Literal[15,16] value=1 raw="1"
    alternate: ExpressionStatement[22,26]
      expression: AssignmentExpression[22,25] operator="="
        left: Identifier[22,23] name="x"
        right: Literal[24,25] value=2 raw="2"
  body[2]: ExpressionStatement[26,40]
    expression: CallExpression[26,40]
      callee: Identifier[26,27] name="g"
      arguments[0]: Identifier[28,29] name="x"
      arguments[1]: ConditionalExpression[30,39]
        test: Identifier[30,31] name="y"
        consequent: BinaryExpression[32,35] operator="+"
          left: Identifier[32,33] name="a"
          right: Identifier[34,35] name="b"
        alternate: BinaryExpression[36,39] operator="+"
          left: Identifier[36,37] name="a"
          right: Identifier[38,39] name="b"
```

## prints {"mode":"beautify"}: code

```
var x;
if (y) x = 1 + 1; else x = 2;
g(x, y ? a + b : a + b);
```

## prints {"mode":"minify"}: code

```
var x;if(y)x=1+1;else x=2;g(x,y?a+b:a+b);
```

## prints {"mode":"copy"}: code

```
var x;if(y)x=1+1;else x=2;g(x,y?a+b:a+b)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=(y,2);g(x,(y,a+b));
```

## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ;[5,6] if[7,9] ([10,11] name[11,12] &&[13,15] num[16,17] )[17,18] name[19,20] ([20,21] )[21,22] ;[22,23] if[24,26] ([27,28] !/~[28,29] name[29,30] )[30,31] name[32,33] ([33,34] )[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,5] value=1 raw="1"
  body[1]: IfStatement[7,23]
    test: LogicalExpression[11,17] operator="&&"
      left: Identifier[11,12] name="p"
      right: Literal[16,17] value=0 raw="0"
    consequent: ExpressionStatement[19,23]
      expression: CallExpression[19,22]
        callee: Identifier[19,20] name="q"
  body[2]: IfStatement[24,36]
    test: UnaryExpression[28,30] prefix operator="!"
      argument: Identifier[29,30] name="r"
    consequent: ExpressionStatement[32,36]
      expression: CallExpression[32,35]
        callee: Identifier[32,33] name="s"
```

## prints {"mode":"beautify"}: code

```
x = 1;
if (p && 0) q();
if (!r) s();
```

## prints {"mode":"minify"}: code

```
x=1;if(p&&0)q();if(!r)s();
```

## prints {"mode":"copy"}: code

```
x = 1;
if (p && 0) q();
if (!r) s();

```

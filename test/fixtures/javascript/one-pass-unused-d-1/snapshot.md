## tokenizes: tokens

```
([0,1] !/~[1,2] name[2,3] ||[4,6] name[7,8] ==/!=/===/!==[9,12] name[13,14] )[14,15] ??[16,18] name[19,22] ([22,23] )[23,24] ;[24,25] name[26,27] =[28,29] ([30,31] name[31,32] ||[33,35] num[36,37] )[37,38] ??[39,41] name[42,43] ([43,44] )[44,45] ;[45,46] name[47,48] =[49,50] ([51,52] name[52,53] ?[54,55] num[56,57] :[58,59] num[60,61] )[61,62] ??[63,65] name[66,67] ([67,68] )[68,69] ;[69,70] name[71,72] =[73,74] ([75,76] name[76,77] ??[78,80] num[81,82] )[82,83] ??[84,86] name[87,88] ([88,89] )[89,90] ;[90,91] name[92,93] =[94,95] ([96,97] name[97,98] &&[99,101] num[102,103] )[103,104] ??[105,107] name[108,109] ([109,110] )[110,111] ;[111,112] name[113,114] =[115,116] ([117,118] name[118,119] ?[120,121] num[122,123] :[124,125] name[126,127] )[127,128] ??[129,131] name[132,133] ([133,134] )[134,135] ;[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: LogicalExpression[0,24] operator="??"
      left: LogicalExpression[1,14] operator="||"
        left: UnaryExpression[1,3] prefix operator="!"
          argument: Identifier[2,3] name="a"
        right: BinaryExpression[7,14] operator="==="
          left: Identifier[7,8] name="b"
          right: Identifier[13,14] name="c"
      right: CallExpression[19,24]
        callee: Identifier[19,22] name="run"
  body[1]: ExpressionStatement[26,46]
    expression: AssignmentExpression[26,45] operator="="
      left: Identifier[26,27] name="x"
      right: LogicalExpression[30,45] operator="??"
        left: LogicalExpression[31,37] operator="||"
          left: Identifier[31,32] name="a"
          right: Literal[36,37] value=1 raw="1"
        right: CallExpression[42,45]
          callee: Identifier[42,43] name="g"
  body[2]: ExpressionStatement[47,70]
    expression: AssignmentExpression[47,69] operator="="
      left: Identifier[47,48] name="y"
      right: LogicalExpression[51,69] operator="??"
        left: ConditionalExpression[52,61]
          test: Identifier[52,53] name="a"
          consequent: Literal[56,57] value=1 raw="1"
          alternate: Literal[60,61] value=2 raw="2"
        right: CallExpression[66,69]
          callee: Identifier[66,67] name="g"
  body[3]: ExpressionStatement[71,91]
    expression: AssignmentExpression[71,90] operator="="
      left: Identifier[71,72] name="z"
      right: LogicalExpression[75,90] operator="??"
        left: LogicalExpression[76,82] operator="??"
          left: Identifier[76,77] name="a"
          right: Literal[81,82] value=1 raw="1"
        right: CallExpression[87,90]
          callee: Identifier[87,88] name="g"
  body[4]: ExpressionStatement[92,112]
    expression: AssignmentExpression[92,111] operator="="
      left: Identifier[92,93] name="w"
      right: LogicalExpression[96,111] operator="??"
        left: LogicalExpression[97,103] operator="&&"
          left: Identifier[97,98] name="a"
          right: Literal[102,103] value=1 raw="1"
        right: CallExpression[108,111]
          callee: Identifier[108,109] name="g"
  body[5]: ExpressionStatement[113,136]
    expression: AssignmentExpression[113,135] operator="="
      left: Identifier[113,114] name="v"
      right: LogicalExpression[117,135] operator="??"
        left: ConditionalExpression[118,127]
          test: Identifier[118,119] name="a"
          consequent: Literal[122,123] value=1 raw="1"
          alternate: Identifier[126,127] name="b"
        right: CallExpression[132,135]
          callee: Identifier[132,133] name="g"
```

## prints {"mode":"beautify"}: code

```
(!a || b === c) ?? run();
x = (a || 1) ?? g();
y = (a ? 1 : 2) ?? g();
z = a ?? 1 ?? g();
w = (a && 1) ?? g();
v = (a ? 1 : b) ?? g();
```

## prints {"mode":"minify"}: code

```
(!a||b===c)??run();x=(a||1)??g();y=(a?1:2)??g();z=a??1??g();w=(a&&1)??g();v=(a?1:b)??g();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
a&&b===c,x=a||1,y=a?1:2,z=a??1,w=(a&&1)??g(),v=(a?1:b)??g();
```

## prints {"mode":"copy"}: code

```
(!a || b === c) ?? run();
x = (a || 1) ?? g();
y = (a ? 1 : 2) ?? g();
z = (a ?? 1) ?? g();
w = (a && 1) ?? g();
v = (a ? 1 : b) ?? g();

```

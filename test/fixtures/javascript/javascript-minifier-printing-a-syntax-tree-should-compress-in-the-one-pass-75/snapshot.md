## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,11] ][11,12] [[12,13] num[13,14] ][14,15] /[15,16] name[16,17] ;[17,18] name[18,19] =[19,20] [[20,21] name[21,29] ][29,30] [[30,31] num[31,32] ][32,33] **[33,35] name[35,36] ;[36,37] name[37,38] =[38,39] +/-[39,40] [[40,41] name[41,49] ][49,50] [[50,51] num[51,52] ][52,53] ;[53,54] name[54,55] =[55,56] [[56,57] name[57,65] ][65,66] [[66,67] num[67,68] ][68,69] ?.[69,71] name[71,78] ([78,79] )[79,80] ;[80,81] name[81,82] =[82,83] name[83,84] /[84,85] [[85,86] name[86,94] ][94,95] [[95,96] num[96,97] ][97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="a"
      right: BinaryExpression[2,17] operator="/"
        left: MemberExpression[2,15] computed
          object: ArrayExpression[2,12]
            elements: Identifier[3,11] name="Infinity"
          property: Literal[13,14] value=0 raw="0"
        right: Identifier[16,17] name="x"
  body[1]: ExpressionStatement[18,37]
    expression: AssignmentExpression[18,36] operator="="
      left: Identifier[18,19] name="b"
      right: BinaryExpression[20,36] operator="**"
        left: MemberExpression[20,33] computed
          object: ArrayExpression[20,30]
            elements: Identifier[21,29] name="Infinity"
          property: Literal[31,32] value=0 raw="0"
        right: Identifier[35,36] name="x"
  body[2]: ExpressionStatement[37,54]
    expression: AssignmentExpression[37,53] operator="="
      left: Identifier[37,38] name="c"
      right: UnaryExpression[39,53] prefix operator="-"
        argument: MemberExpression[40,53] computed
          object: ArrayExpression[40,50]
            elements: Identifier[41,49] name="Infinity"
          property: Literal[51,52] value=0 raw="0"
  body[3]: ExpressionStatement[54,81]
    expression: AssignmentExpression[54,80] operator="="
      left: Identifier[54,55] name="d"
      right: ChainExpression[56,80]
        expression: CallExpression[56,80]
          callee: MemberExpression[56,78] optional
            object: MemberExpression[56,69] computed
              object: ArrayExpression[56,66]
                elements: Identifier[57,65] name="Infinity"
              property: Literal[67,68] value=0 raw="0"
            property: Identifier[71,78] name="toFixed"
  body[4]: ExpressionStatement[81,98]
    expression: AssignmentExpression[81,98] operator="="
      left: Identifier[81,82] name="e"
      right: BinaryExpression[83,98] operator="/"
        left: Identifier[83,84] name="x"
        right: MemberExpression[85,98] computed
          object: ArrayExpression[85,95]
            elements: Identifier[86,94] name="Infinity"
          property: Literal[96,97] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
a = [Infinity][0] / x;
b = [Infinity][0] ** x;
c = -[Infinity][0];
d = [Infinity][0]?.toFixed();
e = x / [Infinity][0];
```

## prints {"mode":"minify"}: code

```
a=[Infinity][0]/x;b=[Infinity][0]**x;c=-[Infinity][0];d=[Infinity][0]?.toFixed();e=x/[Infinity][0];
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a=[1/0][0]/x,b=[1/0][0]**x,c=-[1/0][0],d=[1/0][0]?.toFixed(),e=x/[1/0][0];
```

## prints {"mode":"copy"}: code

```
a=[Infinity][0]/x;b=[Infinity][0]**x;c=-[Infinity][0];d=[Infinity][0]?.toFixed();e=x/[Infinity][0]
```

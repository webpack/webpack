## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ;[3,4] name[5,6] ?.[6,8] name[8,9] ;[9,10] name[11,12] ?[12,13] num[13,15]=0.5 :[15,16] num[16,17] ;[17,18] name[19,20] ??[21,23] name[24,25] ;[25,26] name[27,28] _=[29,32] name[33,34] ;[34,35] name[36,37] _=[38,41] name[42,43] ;[43,44] name[45,46] _=[47,50] name[51,52] ;[52,53] name[54,55] ||[56,58] name[59,60] &&[61,63] name[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: MemberExpression[0,3]
      object: Identifier[0,1] name="a"
      property: Identifier[2,3] name="b"
  body[1]: ExpressionStatement[5,10]
    expression: ChainExpression[5,9]
      expression: MemberExpression[5,9] optional
        object: Identifier[5,6] name="a"
        property: Identifier[8,9] name="b"
  body[2]: ExpressionStatement[11,18]
    expression: ConditionalExpression[11,17]
      test: Identifier[11,12] name="a"
      consequent: Literal[13,15] value=0.5 raw=".5"
      alternate: Literal[16,17] value=1 raw="1"
  body[3]: ExpressionStatement[19,26]
    expression: LogicalExpression[19,25] operator="??"
      left: Identifier[19,20] name="a"
      right: Identifier[24,25] name="b"
  body[4]: ExpressionStatement[27,35]
    expression: AssignmentExpression[27,34] operator="??="
      left: Identifier[27,28] name="a"
      right: Identifier[33,34] name="b"
  body[5]: ExpressionStatement[36,44]
    expression: AssignmentExpression[36,43] operator="||="
      left: Identifier[36,37] name="a"
      right: Identifier[42,43] name="b"
  body[6]: ExpressionStatement[45,53]
    expression: AssignmentExpression[45,52] operator="&&="
      left: Identifier[45,46] name="a"
      right: Identifier[51,52] name="b"
  body[7]: ExpressionStatement[54,66]
    expression: LogicalExpression[54,65] operator="||"
      left: Identifier[54,55] name="a"
      right: LogicalExpression[59,65] operator="&&"
        left: Identifier[59,60] name="b"
        right: Identifier[64,65] name="c"
```

## prints {"mode":"beautify"}: code

```
a.b;
a?.b;
a ? .5 : 1;
a ?? b;
a ??= b;
a ||= b;
a &&= b;
a || b && c;
```

## prints {"mode":"minify"}: code

```
a.b;a?.b;a?.5:1;a??b;a??=b;a||=b;a&&=b;a||b&&c;
```

## prints {"mode":"copy"}: code

```
a.b; a?.b; a?.5:1; a ?? b; a ??= b; a ||= b; a &&= b; a || b && c;
```

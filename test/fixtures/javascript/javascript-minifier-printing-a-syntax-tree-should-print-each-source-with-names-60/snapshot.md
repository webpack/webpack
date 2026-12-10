## tokenizes: tokens

```
num[0,2]=1 .[2,3] name[3,4] ;[4,5] num[6,9] .[9,10] name[10,11] ;[11,12] num[13,15]=0 .[15,16] name[16,17] ;[17,18] num[19,22]=1000 .[22,23] name[23,24] ;[24,25] num[26,30]=16 .[30,31] name[31,32] ;[32,33] num[34,37]=1 .[37,38] name[38,39] ;[39,40] num[41,44]=7 .[44,45] name[45,46] ;[46,47] num[48,50]=7 .[50,51] name[51,52] ;[52,53] num[54,59]=null ;[59,60] +/-[61,62] num[62,67]=null ;[67,68] name[69,70] =[71,72] num[73,78]=null .[78,79] name[79,80] ;[80,81] ([82,83] {[83,84] [[85,86] num[86,91]=null ][91,92] :[92,93] num[94,95] ,[95,96] name[97,98] :[98,99] num[100,105]=null }[106,107] )[107,108] ;[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="script"
  body[0]: ExpressionStatement[0,5]
    expression: MemberExpression[0,4]
      object: Literal[0,2] value=1 raw="1."
      property: Identifier[3,4] name="x"
  body[1]: ExpressionStatement[6,12]
    expression: MemberExpression[6,11]
      object: Literal[6,9] value=0.5 raw="0.5"
      property: Identifier[10,11] name="x"
  body[2]: ExpressionStatement[13,18]
    expression: MemberExpression[13,17]
      object: Literal[13,15] value=0 raw="0."
      property: Identifier[16,17] name="x"
  body[3]: ExpressionStatement[19,25]
    expression: MemberExpression[19,24]
      object: Literal[19,22] value=1000 raw="1e3"
      property: Identifier[23,24] name="x"
  body[4]: ExpressionStatement[26,33]
    expression: MemberExpression[26,32]
      object: Literal[26,30] value=16 raw="0x10"
      property: Identifier[31,32] name="x"
  body[5]: ExpressionStatement[34,40]
    expression: MemberExpression[34,39]
      object: Literal[34,37] value=1 raw="0b1"
      property: Identifier[38,39] name="x"
  body[6]: ExpressionStatement[41,47]
    expression: MemberExpression[41,46]
      object: Literal[41,44] value=7 raw="0o7"
      property: Identifier[45,46] name="x"
  body[7]: ExpressionStatement[48,53]
    expression: MemberExpression[48,52]
      object: Literal[48,50] value=7 raw="07"
      property: Identifier[51,52] name="x"
  body[8]: ExpressionStatement[54,60]
    expression: Literal[54,59] value=null raw="1e999"
  body[9]: ExpressionStatement[61,68]
    expression: UnaryExpression[61,67] prefix operator="-"
      argument: Literal[62,67] value=null raw="1e999"
  body[10]: ExpressionStatement[69,81]
    expression: AssignmentExpression[69,80] operator="="
      left: Identifier[69,70] name="x"
      right: MemberExpression[73,80]
        object: Literal[73,78] value=null raw="1e999"
        property: Identifier[79,80] name="y"
  body[11]: ExpressionStatement[82,109]
    expression: ObjectExpression[83,107]
      properties[0]: Property[85,95] computed kind="init"
        key: Literal[86,91] value=null raw="1e999"
        value: Literal[94,95] value=1 raw="1"
      properties[1]: Property[97,105] kind="init"
        key: Identifier[97,98] name="a"
        value: Literal[100,105] value=null raw="1e999"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:48)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=(1/0).y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=(1/0).y;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=(1/0).y;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=(1/0).y

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=(1/0).y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=(1/0).y;
```

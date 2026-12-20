## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] =[5,6] num[7,8] }[9,10] =[11,12] name[13,14] )[14,15] ;[15,16] var[17,20] {[21,22] name[23,24] =[25,26] num[27,28] }[29,30] =[31,32] name[33,34] ;[34,35] ([36,37] {[37,38] name[39,40] :[40,41] name[42,43] =[44,45] num[46,47] }[48,49] =[50,51] name[52,53] )[53,54] ;[54,55] ([56,57] {[57,58] string[59,62|60,61]="a" :[62,63] name[64,65] =[66,67] num[68,69] }[70,71] =[72,73] name[74,75] )[75,76] ;[76,77] ([78,79] {[79,80] name[81,82] :[82,83] name[84,85] =[86,87] num[88,89] }[90,91] =[92,93] name[94,95] )[95,96] ;[96,97] ([98,99] {[99,100] name[101,102] :[102,103] name[104,105] }[106,107] =[108,109] name[110,111] )[111,112] ;[112,113] ([114,115] {[115,116] name[117,118] :[118,119] name[120,121] }[122,123] =[124,125] name[126,127] )[127,128] ;[128,129] var[130,133] {[134,135] name[136,137] :[137,138] name[139,140] }[141,142] =[143,144] name[145,146] ;[146,147] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[1,14] operator="="
      left: ObjectPattern[1,10]
        properties: Property[3,8] shorthand kind="init"
          key: Identifier[3,4] name="a"
          value: AssignmentPattern[3,8]
            left: Identifier[3,4] name="a"
            right: Literal[7,8] value=1 raw="1"
      right: Identifier[13,14] name="b"
  body[1]: VariableDeclaration[17,35] kind="var"
    declarations: VariableDeclarator[21,34]
      id: ObjectPattern[21,30]
        properties: Property[23,28] shorthand kind="init"
          key: Identifier[23,24] name="a"
          value: AssignmentPattern[23,28]
            left: Identifier[23,24] name="a"
            right: Literal[27,28] value=1 raw="1"
      init: Identifier[33,34] name="b"
  body[2]: ExpressionStatement[36,55]
    expression: AssignmentExpression[37,53] operator="="
      left: ObjectPattern[37,49]
        properties: Property[39,47] kind="init"
          key: Identifier[39,40] name="a"
          value: AssignmentPattern[42,47]
            left: Identifier[42,43] name="b"
            right: Literal[46,47] value=1 raw="1"
      right: Identifier[52,53] name="c"
  body[3]: ExpressionStatement[56,77]
    expression: AssignmentExpression[57,75] operator="="
      left: ObjectPattern[57,71]
        properties: Property[59,69] kind="init"
          key: Literal[59,62] value="a" raw="'a'"
          value: AssignmentPattern[64,69]
            left: Identifier[64,65] name="a"
            right: Literal[68,69] value=1 raw="1"
      right: Identifier[74,75] name="c"
  body[4]: ExpressionStatement[78,97]
    expression: AssignmentExpression[79,95] operator="="
      left: ObjectPattern[79,91]
        properties: Property[81,89] kind="init"
          key: Identifier[81,82] name="a"
          value: AssignmentPattern[84,89]
            left: Identifier[84,85] name="a"
            right: Literal[88,89] value=1 raw="1"
      right: Identifier[94,95] name="b"
  body[5]: ExpressionStatement[98,113]
    expression: AssignmentExpression[99,111] operator="="
      left: ObjectPattern[99,107]
        properties: Property[101,105] kind="init"
          key: Identifier[101,102] name="a"
          value: Identifier[104,105] name="a"
      right: Identifier[110,111] name="b"
  body[6]: ExpressionStatement[114,129]
    expression: AssignmentExpression[115,127] operator="="
      left: ObjectPattern[115,123]
        properties: Property[117,121] kind="init"
          key: Identifier[117,118] name="a"
          value: Identifier[120,121] name="c"
      right: Identifier[126,127] name="b"
  body[7]: VariableDeclaration[130,147] kind="var"
    declarations: VariableDeclarator[134,146]
      id: ObjectPattern[134,142]
        properties: Property[136,140] kind="init"
          key: Identifier[136,137] name="a"
          value: Identifier[139,140] name="a"
      init: Identifier[145,146] name="b"
```

## prints {"mode":"beautify"}: code

```
({ a = 1 } = b);
var { a = 1 } = b;
({ a: b = 1 } = c);
({ a = 1 } = c);
({ a = 1 } = b);
({ a } = b);
({ a: c } = b);
var { a } = b;
```

## prints {"mode":"minify"}: code

```
({a=1}=b);var{a=1}=b;({a:b=1}=c);({a=1}=c);({a=1}=b);({a}=b);({a:c}=b);var{a}=b;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
({a=1}=b);var{a=1}=b;({a:b=1}=c),({a=1}=c),({a=1}=b),({a}=b),({a:c}=b);var{a}=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
({a=1}=b);var{a=1}=b;({a:b=1}=c),({a=1}=c),({a=1}=b),({a}=b),({a:c}=b);var{a}=b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
({a=1}=b);var{a=1}=b;({a:b=1}=c),({'a':a=1}=c),({a=1}=b),({a}=b),({a:c}=b);var{a}=b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
({a=1}=b)
var{a=1}=b;({a:b=1}=c),({a=1}=c),({a=1}=b),({a}=b),({a:c}=b)
var{a}=b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
({a=1}=b);var{a=1}=b;({a:b=1}=c),({a=1}=c),({a=1}=b),({a}=b),({a:c}=b);var{a}=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
({a=1}=b);var{a=1}=b;({a:b=1}=c),({a=1}=c),({a=1}=b),({a}=b),({a:c}=b);var{a}=b;
```

## prints {"mode":"copy"}: code

```
({ a = 1 } = b); var { a = 1 } = b; ({ a: b = 1 } = c); ({ 'a': a = 1 } = c); ({ a: a = 1 } = b); ({ a: a } = b); ({ a: c } = b); var { a: a } = b;
```

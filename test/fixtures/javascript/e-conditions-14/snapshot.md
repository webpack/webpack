## tokenizes: tokens

```
name[0,1] +/-[2,3] string[4,6|5,5]="" ==/!=/===/!==[7,9] ([10,11] name[11,12] |[13,14] name[15,16] )[16,17] ;[17,18] typeof[19,25] name[26,27] ==/!=/===/!==[28,30] name[31,32] +/-[33,34] string[35,37|36,36]="" ;[37,38] ([39,40] name[40,41] |[42,43] num[44,45] )[45,46] </>/<=/>=[47,48] ([49,50] name[50,51] |[52,53] num[54,55] )[55,56] ;[56,57] !/~[58,59] name[59,60] ==/!=/===/!==[61,63] !/~[64,65] name[65,66] ;[66,67] name[68,69] ([69,70] )[70,71] ==/!=/===/!==[72,75] ([76,77] name[77,78] ([78,79] )[79,80] ,[80,81] name[82,83] ([83,84] )[84,85] )[85,86] ;[86,87] name[88,89] ==/!=/===/!==[90,92] name[93,94] ;[94,95] name[96,97] +/-[98,99] string[100,102|101,101]="" </>/<=/>=[103,104] name[105,106] ;[106,107] name[108,109] =[110,111] name[112,113] +/-[114,115] string[116,118|117,117]="" ==/!=/===/!==[119,121] ([122,123] name[123,124] |[125,126] name[127,128] )[128,129] ;[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: BinaryExpression[0,17] operator="=="
      left: BinaryExpression[0,6] operator="+"
        left: Identifier[0,1] name="a"
        right: Literal[4,6] raw="\"\""
      right: BinaryExpression[11,16] operator="|"
        left: Identifier[11,12] name="b"
        right: Identifier[15,16] name="c"
  body[1]: ExpressionStatement[19,38]
    expression: BinaryExpression[19,37] operator="!="
      left: UnaryExpression[19,27] prefix operator="typeof"
        argument: Identifier[26,27] name="a"
      right: BinaryExpression[31,37] operator="+"
        left: Identifier[31,32] name="b"
        right: Literal[35,37] raw="\"\""
  body[2]: ExpressionStatement[39,57]
    expression: BinaryExpression[39,56] operator="<"
      left: BinaryExpression[40,45] operator="|"
        left: Identifier[40,41] name="a"
        right: Literal[44,45] value=0 raw="0"
      right: BinaryExpression[50,55] operator="|"
        left: Identifier[50,51] name="b"
        right: Literal[54,55] value=0 raw="0"
  body[3]: ExpressionStatement[58,67]
    expression: BinaryExpression[58,66] operator="=="
      left: UnaryExpression[58,60] prefix operator="!"
        argument: Identifier[59,60] name="a"
      right: UnaryExpression[64,66] prefix operator="!"
        argument: Identifier[65,66] name="b"
  body[4]: ExpressionStatement[68,87]
    expression: BinaryExpression[68,86] operator="==="
      left: CallExpression[68,71]
        callee: Identifier[68,69] name="f"
      right: SequenceExpression[77,85]
        expressions[0]: CallExpression[77,80]
          callee: Identifier[77,78] name="g"
        expressions[1]: CallExpression[82,85]
          callee: Identifier[82,83] name="h"
  body[5]: ExpressionStatement[88,95]
    expression: BinaryExpression[88,94] operator="=="
      left: Identifier[88,89] name="a"
      right: Identifier[93,94] name="b"
  body[6]: ExpressionStatement[96,107]
    expression: BinaryExpression[96,106] operator="<"
      left: BinaryExpression[96,102] operator="+"
        left: Identifier[96,97] name="a"
        right: Literal[100,102] raw="\"\""
      right: Identifier[105,106] name="b"
  body[7]: ExpressionStatement[108,130]
    expression: AssignmentExpression[108,129] operator="="
      left: Identifier[108,109] name="x"
      right: BinaryExpression[112,129] operator="=="
        left: BinaryExpression[112,118] operator="+"
          left: Identifier[112,113] name="a"
          right: Literal[116,118] raw="\"\""
        right: BinaryExpression[123,128] operator="|"
          left: Identifier[123,124] name="b"
          right: Identifier[127,128] name="c"
```

## prints {"mode":"beautify"}: code

```
a + "" == (b | c);
typeof a != b + "";
(a | 0) < (b | 0);
!a == !b;
f() === (g(), h());
a == b;
a + "" < b;
x = a + "" == (b | c);
```

## prints {"mode":"minify"}: code

```
a+""==(b|c);typeof a!=b+"";(a|0)<(b|0);!a==!b;f()===(g(),h());a==b;a+""<b;x=a+""==(b|c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
a+"",b|c,b+"",a|0,b|0,a,b,f(),g(),h(),a==b,a+""<b,x=a+""==(b|c);
```

## prints {"mode":"copy"}: code

```
a + "" == (b | c);
typeof a != b + "";
(a | 0) < (b | 0);
!a == !b;
f() === (g(), h());
a == b;
a + "" < b;
x = a + "" == (b | c);

```

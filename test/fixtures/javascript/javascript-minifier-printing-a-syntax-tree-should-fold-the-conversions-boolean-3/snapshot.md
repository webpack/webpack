## tokenizes: tokens

```
name[0,1] =[1,2] name[2,9] ([9,10] name[10,11] )[11,12] ?[12,13] num[13,14] :[14,15] num[15,16] ;[16,17] name[17,18] =[18,19] name[19,26] ([26,27] name[27,28] )[28,29] .[29,30] name[30,31] ;[31,32] name[32,33] =[33,34] name[34,41] ([41,42] name[42,43] )[43,44] +/-[44,45] num[45,46] ;[46,47] name[47,48] =[48,49] name[49,56] ([56,57] name[57,58] ,[58,59] name[59,60] )[60,61] ;[61,62] name[62,63] =[63,64] name[64,71] ([71,72] ...[72,75] name[75,76] )[76,77] ;[77,78] name[78,79] =[79,80] name[80,87] ?.[87,89] ([89,90] name[90,91] )[91,92] ;[92,93] name[93,94] =[94,95] name[95,102] ([102,103] ([103,104] name[104,105] ,[105,106] name[106,107] )[107,108] )[108,109] ;[109,110] name[110,117] ([117,118] {[118,119] }[119,120] .[120,121] name[121,122] )[122,123] ;[123,124] name[124,125] =[125,126] new[126,129] name[130,137] ([137,138] name[138,139] )[139,140] ;[140,141] name[141,142] =[142,143] name[143,150] ([150,151] name[151,152] )[152,153] ([153,154] num[154,155] )[155,156] ;[156,157] name[157,158] =[158,159] name[159,166] ([166,167] comment[167,175|169,173|167,169]/* name[175,176] )[176,177] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="a"
      right: ConditionalExpression[2,16]
        test: CallExpression[2,12]
          callee: Identifier[2,9] name="Boolean"
          arguments: Identifier[10,11] name="b"
        consequent: Literal[13,14] value=1 raw="1"
        alternate: Literal[15,16] value=2 raw="2"
  body[1]: ExpressionStatement[17,32]
    expression: AssignmentExpression[17,31] operator="="
      left: Identifier[17,18] name="c"
      right: MemberExpression[19,31]
        object: CallExpression[19,29]
          callee: Identifier[19,26] name="Boolean"
          arguments: Identifier[27,28] name="b"
        property: Identifier[30,31] name="x"
  body[2]: ExpressionStatement[32,47]
    expression: AssignmentExpression[32,46] operator="="
      left: Identifier[32,33] name="d"
      right: BinaryExpression[34,46] operator="+"
        left: CallExpression[34,44]
          callee: Identifier[34,41] name="Boolean"
          arguments: Identifier[42,43] name="b"
        right: Literal[45,46] value=1 raw="1"
  body[3]: ExpressionStatement[47,62]
    expression: AssignmentExpression[47,61] operator="="
      left: Identifier[47,48] name="e"
      right: CallExpression[49,61]
        callee: Identifier[49,56] name="Boolean"
        arguments[0]: Identifier[57,58] name="b"
        arguments[1]: Identifier[59,60] name="c"
  body[4]: ExpressionStatement[62,78]
    expression: AssignmentExpression[62,77] operator="="
      left: Identifier[62,63] name="g"
      right: CallExpression[64,77]
        callee: Identifier[64,71] name="Boolean"
        arguments: SpreadElement[72,76]
          argument: Identifier[75,76] name="b"
  body[5]: ExpressionStatement[78,93]
    expression: AssignmentExpression[78,92] operator="="
      left: Identifier[78,79] name="h"
      right: ChainExpression[80,92]
        expression: CallExpression[80,92] optional
          callee: Identifier[80,87] name="Boolean"
          arguments: Identifier[90,91] name="b"
  body[6]: ExpressionStatement[93,110]
    expression: AssignmentExpression[93,109] operator="="
      left: Identifier[93,94] name="k"
      right: CallExpression[95,109]
        callee: Identifier[95,102] name="Boolean"
        arguments: SequenceExpression[104,107]
          expressions[0]: Identifier[104,105] name="b"
          expressions[1]: Identifier[106,107] name="c"
  body[7]: ExpressionStatement[110,124]
    expression: CallExpression[110,123]
      callee: Identifier[110,117] name="Boolean"
      arguments: MemberExpression[118,122]
        object: ObjectExpression[118,120]
        property: Identifier[121,122] name="x"
  body[8]: ExpressionStatement[124,141]
    expression: AssignmentExpression[124,140] operator="="
      left: Identifier[124,125] name="l"
      right: NewExpression[126,140]
        callee: Identifier[130,137] name="Boolean"
        arguments: Identifier[138,139] name="b"
  body[9]: ExpressionStatement[141,157]
    expression: AssignmentExpression[141,156] operator="="
      left: Identifier[141,142] name="m"
      right: CallExpression[143,156]
        callee: CallExpression[143,153]
          callee: Identifier[143,150] name="Boolean"
          arguments: Identifier[151,152] name="b"
        arguments: Literal[154,155] value=1 raw="1"
  body[10]: ExpressionStatement[157,177]
    expression: AssignmentExpression[157,177] operator="="
      left: Identifier[157,158] name="n"
      right: CallExpression[159,177]
        callee: Identifier[159,166] name="Boolean"
        arguments: Identifier[175,176] name="b"
```

## prints {"mode":"beautify"}: code

```
a = Boolean(b) ? 1 : 2;
c = Boolean(b).x;
d = Boolean(b) + 1;
e = Boolean(b, c);
g = Boolean(...b);
h = Boolean?.(b);
k = Boolean((b, c));
Boolean({}.x);
l = new Boolean(b);
m = Boolean(b)(1);
n = Boolean(b);
```

## prints {"mode":"minify"}: code

```
a=Boolean(b)?1:2;c=Boolean(b).x;d=Boolean(b)+1;e=Boolean(b,c);g=Boolean(...b);h=Boolean?.(b);k=Boolean((b,c));Boolean({}.x);l=new Boolean(b);m=Boolean(b)(1);n=Boolean(b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
a=Boolean(b)?1:2,c=Boolean(b).x,d=Boolean(b)+1,e=Boolean(b,c),g=Boolean(...b),h=Boolean?.(b),k=Boolean((b,c)),l=new Boolean(b),m=Boolean(b)(1),n=Boolean(/*! k */b);
```

## prints {"mode":"copy"}: code

```
a=Boolean(b)?1:2;c=Boolean(b).x;d=Boolean(b)+1;e=Boolean(b,c);g=Boolean(...b);h=Boolean?.(b);k=Boolean((b,c));Boolean({}.x);l=new Boolean(b);m=Boolean(b)(1);n=Boolean(/*! k */b)
```

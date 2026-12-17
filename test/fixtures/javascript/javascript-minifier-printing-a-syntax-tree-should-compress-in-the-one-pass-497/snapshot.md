## tokenizes: tokens

```
([0,1] true[1,5] &&[5,7] name[7,8] .[8,9] name[9,10] )[10,11] ([11,12] )[12,13] ;[13,14] ([14,15] num[15,16] ?[16,17] name[17,18] [[18,19] name[19,20] ][20,21] :[21,22] num[22,23] )[23,24] `[24,25] template[25,25] `[25,26] ;[26,27] name[27,28] ([28,29] typeof[29,35] ([35,36] num[36,37] ?[37,38] name[38,39] :[39,40] num[40,41] )[41,42] ,[42,43] delete[43,49] ([49,50] num[50,51] ?[51,52] num[52,53] :[53,54] name[54,55] .[55,56] name[56,57] )[57,58] )[58,59] ;[59,60] ([60,61] num[61,62] ||[62,64] name[64,65] ?.[65,67] name[67,68] )[68,69] ([69,70] )[70,71] ;[71,72] ([72,73] num[73,74] ?[74,75] name[75,79] :[79,80] num[80,81] )[81,82] ([82,83] name[83,84] )[84,85] ;[85,86] ([86,87] num[87,88] ?[88,89] name[89,90] :[90,91] num[91,92] )[92,93] ([93,94] )[94,95] ;[95,96] new[96,99] ([99,100] num[100,101] ?[101,102] name[102,103] .[103,104] name[104,105] :[105,106] num[106,107] )[107,108] ;[108,109] ([109,110] name[110,111] ?[111,112] name[112,113] .[113,114] name[114,115] :[115,116] num[116,117] )[117,118] ([118,119] )[119,120] ;[120,121] ([121,122] null[122,126] ??[126,128] name[128,129] .[129,130] name[130,131] )[131,132] ([132,133] )[133,134] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: LogicalExpression[1,10] operator="&&"
        left: Literal[1,5] value=true raw="true"
        right: MemberExpression[7,10]
          object: Identifier[7,8] name="x"
          property: Identifier[9,10] name="y"
  body[1]: ExpressionStatement[14,27]
    expression: TaggedTemplateExpression[14,26]
      tag: ConditionalExpression[15,23]
        test: Literal[15,16] value=1 raw="1"
        consequent: MemberExpression[17,21] computed
          object: Identifier[17,18] name="x"
          property: Identifier[19,20] name="y"
        alternate: Literal[22,23] value=2 raw="2"
      quasi: TemplateLiteral[24,26]
        quasis: TemplateElement[25,25] value={"raw":"","cooked":""} tail
  body[2]: ExpressionStatement[27,60]
    expression: CallExpression[27,59]
      callee: Identifier[27,28] name="f"
      arguments[0]: UnaryExpression[29,42] prefix operator="typeof"
        argument: ConditionalExpression[36,41]
          test: Literal[36,37] value=1 raw="1"
          consequent: Identifier[38,39] name="x"
          alternate: Literal[40,41] value=2 raw="2"
      arguments[1]: UnaryExpression[43,58] prefix operator="delete"
        argument: ConditionalExpression[50,57]
          test: Literal[50,51] value=0 raw="0"
          consequent: Literal[52,53] value=1 raw="1"
          alternate: MemberExpression[54,57]
            object: Identifier[54,55] name="x"
            property: Identifier[56,57] name="y"
  body[3]: ExpressionStatement[60,72]
    expression: CallExpression[60,71]
      callee: LogicalExpression[61,68] operator="||"
        left: Literal[61,62] value=0 raw="0"
        right: ChainExpression[64,68]
          expression: MemberExpression[64,68] optional
            object: Identifier[64,65] name="x"
            property: Identifier[67,68] name="y"
  body[4]: ExpressionStatement[72,86]
    expression: CallExpression[72,85]
      callee: ConditionalExpression[73,81]
        test: Literal[73,74] value=1 raw="1"
        consequent: Identifier[75,79] name="eval"
        alternate: Literal[80,81] value=2 raw="2"
      arguments: Identifier[83,84] name="s"
  body[5]: ExpressionStatement[86,96]
    expression: CallExpression[86,95]
      callee: ConditionalExpression[87,92]
        test: Literal[87,88] value=1 raw="1"
        consequent: Identifier[89,90] name="x"
        alternate: Literal[91,92] value=2 raw="2"
  body[6]: ExpressionStatement[96,109]
    expression: NewExpression[96,108]
      callee: ConditionalExpression[100,107]
        test: Literal[100,101] value=1 raw="1"
        consequent: MemberExpression[102,105]
          object: Identifier[102,103] name="x"
          property: Identifier[104,105] name="y"
        alternate: Literal[106,107] value=2 raw="2"
  body[7]: ExpressionStatement[109,121]
    expression: CallExpression[109,120]
      callee: ConditionalExpression[110,117]
        test: Identifier[110,111] name="c"
        consequent: MemberExpression[112,115]
          object: Identifier[112,113] name="x"
          property: Identifier[114,115] name="y"
        alternate: Literal[116,117] value=2 raw="2"
  body[8]: ExpressionStatement[121,134]
    expression: CallExpression[121,134]
      callee: LogicalExpression[122,131] operator="??"
        left: Literal[122,126] raw="null"
        right: MemberExpression[128,131]
          object: Identifier[128,129] name="x"
          property: Identifier[130,131] name="y"
```

## prints {"mode":"beautify"}: code

```
(true && x.y)();
(1 ? x[y] : 2)``;
f(typeof (1 ? x : 2), delete (0 ? 1 : x.y));
(0 || x?.y)();
(1 ? eval : 2)(s);
(1 ? x : 2)();
new (1 ? x.y : 2)();
(c ? x.y : 2)();
(null ?? x.y)();
```

## prints {"mode":"minify"}: code

```
(true&&x.y)();(1?x[y]:2)``;f(typeof(1?x:2),delete(0?1:x.y));(0||x?.y)();(1?eval:2)(s);(1?x:2)();new(1?x.y:2);(c?x.y:2)();(null??x.y)();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(0,x.y)(),(0,x[y])``,f(typeof(0,x),(x.y,!0)),(0,x?.y)(),(0,eval)(s),x(),new x.y,(c?x.y:2)(),(0,x.y)();
```

## prints {"mode":"copy"}: code

```
(true&&x.y)();(1?x[y]:2)``;f(typeof(1?x:2),delete(0?1:x.y));(0||x?.y)();(1?eval:2)(s);(1?x:2)();new(1?x.y:2);(c?x.y:2)();(null??x.y)()
```

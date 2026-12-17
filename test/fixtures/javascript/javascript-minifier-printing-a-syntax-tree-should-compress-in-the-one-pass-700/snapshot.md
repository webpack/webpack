## tokenizes: tokens

```
new[0,3] name[4,11] ;[11,12] new[12,15] name[16,23] ([23,24] [[24,25] {[25,26] }[26,27] ,[27,28] [[28,29] ][29,30] ,[30,31] function[31,39] ([39,40] )[40,41] {[41,42] }[42,43] ,[43,44] ([44,45] )[45,46] =>[46,48] {[48,49] }[49,50] ][50,51] )[51,52] ;[52,53] new[53,56] name[57,64] ([64,65] [[65,66] num[66,67] ][67,68] )[68,69] ;[69,70] new[70,73] name[74,81] ([81,82] [[82,83] ,[83,84] {[84,85] }[85,86] ][86,87] )[87,88] ;[88,89] new[89,92] name[93,100] ([100,101] [[101,102] [[102,103] {[103,104] }[104,105] ,[105,106] num[106,107] ][107,108] ,[108,109] [[109,110] [[110,111] ][111,112] ][112,113] ][113,114] )[114,115] ;[115,116] new[116,119] name[120,127] ([127,128] [[128,129] [[129,130] num[130,131] ,[131,132] num[132,133] ][133,134] ][134,135] )[135,136] ;[136,137] new[137,140] name[141,148] ([148,149] [[149,150] [[150,151] ][151,152] ][152,153] )[153,154] ;[154,155] new[155,158] name[159,166] ([166,167] [[167,168] num[168,169] ][169,170] )[170,171] ;[171,172] new[172,175] name[176,183] ([183,184] [[184,185] ,[185,186] ][186,187] )[187,188] ;[188,189] new[189,192] name[193,196] ([196,197] [[197,198] [[198,199] num[199,200] ][200,201] ,[201,202] [[202,203] ][203,204] ][204,205] )[205,206] ;[206,207] new[207,210] name[211,214] ([214,215] [[215,216] ,[216,217] ][217,218] )[218,219] ;[219,220] new[220,223] name[224,227] ([227,228] string[228,232|229,231]="ab" )[232,233] ;[233,234] new[234,237] name[238,241] ([241,242] [[242,243] num[243,244] ][244,245] )[245,246] ;[246,247] name[247,251] .[251,252] name[252,261] ([261,262] num[262,263] )[263,264] ;[264,265] name[265,266] =[266,267] num[267,268] end=268
```

## parses: tree

```
Program[0,268] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: NewExpression[0,11]
      callee: Identifier[4,11] name="WeakSet"
  body[1]: ExpressionStatement[12,53]
    expression: NewExpression[12,52]
      callee: Identifier[16,23] name="WeakSet"
      arguments: ArrayExpression[24,51]
        elements[0]: ObjectExpression[25,27]
        elements[1]: ArrayExpression[28,30]
        elements[2]: FunctionExpression[31,43]
          body: BlockStatement[41,43]
        elements[3]: ArrowFunctionExpression[44,50]
          body: BlockStatement[48,50]
  body[2]: ExpressionStatement[53,70]
    expression: NewExpression[53,69]
      callee: Identifier[57,64] name="WeakSet"
      arguments: ArrayExpression[65,68]
        elements: Literal[66,67] value=1 raw="1"
  body[3]: ExpressionStatement[70,89]
    expression: NewExpression[70,88]
      callee: Identifier[74,81] name="WeakSet"
      arguments: ArrayExpression[82,87]
        elements[0]: null
        elements[1]: ObjectExpression[84,86]
  body[4]: ExpressionStatement[89,116]
    expression: NewExpression[89,115]
      callee: Identifier[93,100] name="WeakMap"
      arguments: ArrayExpression[101,114]
        elements[0]: ArrayExpression[102,108]
          elements[0]: ObjectExpression[103,105]
          elements[1]: Literal[106,107] value=1 raw="1"
        elements[1]: ArrayExpression[109,113]
          elements: ArrayExpression[110,112]
  body[5]: ExpressionStatement[116,137]
    expression: NewExpression[116,136]
      callee: Identifier[120,127] name="WeakMap"
      arguments: ArrayExpression[128,135]
        elements: ArrayExpression[129,134]
          elements[0]: Literal[130,131] value=1 raw="1"
          elements[1]: Literal[132,133] value=1 raw="1"
  body[6]: ExpressionStatement[137,155]
    expression: NewExpression[137,154]
      callee: Identifier[141,148] name="WeakMap"
      arguments: ArrayExpression[149,153]
        elements: ArrayExpression[150,152]
  body[7]: ExpressionStatement[155,172]
    expression: NewExpression[155,171]
      callee: Identifier[159,166] name="WeakMap"
      arguments: ArrayExpression[167,170]
        elements: Literal[168,169] value=1 raw="1"
  body[8]: ExpressionStatement[172,189]
    expression: NewExpression[172,188]
      callee: Identifier[176,183] name="WeakMap"
      arguments: ArrayExpression[184,187]
        elements: null
  body[9]: ExpressionStatement[189,207]
    expression: NewExpression[189,206]
      callee: Identifier[193,196] name="Map"
      arguments: ArrayExpression[197,205]
        elements[0]: ArrayExpression[198,201]
          elements: Literal[199,200] value=1 raw="1"
        elements[1]: ArrayExpression[202,204]
  body[10]: ExpressionStatement[207,220]
    expression: NewExpression[207,219]
      callee: Identifier[211,214] name="Map"
      arguments: ArrayExpression[215,218]
        elements: null
  body[11]: ExpressionStatement[220,234]
    expression: NewExpression[220,233]
      callee: Identifier[224,227] name="Map"
      arguments: Literal[228,232] value="ab" raw="\"ab\""
  body[12]: ExpressionStatement[234,247]
    expression: NewExpression[234,246]
      callee: Identifier[238,241] name="Set"
      arguments: ArrayExpression[242,245]
        elements: Literal[243,244] value=1 raw="1"
  body[13]: ExpressionStatement[247,265]
    expression: CallExpression[247,264]
      callee: MemberExpression[247,261]
        object: Identifier[247,251] name="JSON"
        property: Identifier[252,261] name="stringify"
      arguments: Literal[262,263] value=1 raw="1"
  body[14]: ExpressionStatement[265,268]
    expression: AssignmentExpression[265,268] operator="="
      left: Identifier[265,266] name="x"
      right: Literal[267,268] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new WeakSet();
new WeakSet([{}, [], function () {}, () => {}]);
new WeakSet([1]);
new WeakSet([, {}]);
new WeakMap([[{}, 1], [[]]]);
new WeakMap([[1, 1]]);
new WeakMap([[]]);
new WeakMap([1]);
new WeakMap([,]);
new Map([[1], []]);
new Map([,]);
new Map("ab");
new Set([1]);
JSON.stringify(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
new WeakSet;new WeakSet([{},[],function(){},()=>{}]);new WeakSet([1]);new WeakSet([,{}]);new WeakMap([[{},1],[[]]]);new WeakMap([[1,1]]);new WeakMap([[]]);new WeakMap([1]);new WeakMap([,]);new Map([[1],[]]);new Map([,]);new Map("ab");new Set([1]);JSON.stringify(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2020,"unsafe":true},"mangle":{"toplevel":false}}: code

```
new WeakSet([1]),new WeakSet([,{}]),new WeakMap([[1,1]]),new WeakMap([[]]),new WeakMap([1]),new WeakMap([,]),new Map([,]),new Map("ab"),JSON.stringify(1),x=1;
```

## prints {"mode":"copy"}: code

```
new WeakSet;new WeakSet([{},[],function(){},()=>{}]);new WeakSet([1]);new WeakSet([,{}]);new WeakMap([[{},1],[[]]]);new WeakMap([[1,1]]);new WeakMap([[]]);new WeakMap([1]);new WeakMap([,]);new Map([[1],[]]);new Map([,]);new Map("ab");new Set([1]);JSON.stringify(1);x=1
```

## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] {[9,10] if[12,14] ([15,16] name[16,17] )[17,18] break[19,24] ;[24,25] name[27,30] name[31,32] =[33,34] name[35,38] ([38,39] )[39,40] ;[40,41] name[43,46] ([46,47] name[47,48] )[48,49] ;[49,50] name[52,55] ([55,56] name[56,57] )[57,58] ;[58,59] }[60,61] while[62,67] ([68,69] name[69,70] )[70,71] {[72,73] if[75,77] ([78,79] name[79,80] ([80,81] name[81,82] )[82,83] )[83,84] break[85,90] ;[90,91] class[93,98] name[99,100] {[101,102] }[102,103] name[105,108] ([108,109] name[109,110] )[110,111] ;[111,112] name[114,117] ([117,118] name[118,119] )[119,120] ;[120,121] }[122,123] for[124,127] ([128,129] ;[129,130] ;[130,131] )[131,132] {[133,134] if[136,138] ([139,140] name[140,141] )[141,142] name[143,144] ([144,145] )[145,146] ;[146,147] else[149,153] break[154,159] ;[159,160] name[162,165] name[166,167] =[168,169] name[170,173] ([173,174] )[174,175] ;[175,176] name[178,181] ([181,182] name[182,183] )[183,184] ;[184,185] name[187,190] ([190,191] name[191,192] )[192,193] ;[193,194] }[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: ForStatement[0,61]
    body: BlockStatement[9,61]
      body[0]: IfStatement[12,25]
        test: Identifier[16,17] name="x"
        consequent: BreakStatement[19,25]
      body[1]: VariableDeclaration[27,41] kind="let"
        declarations: VariableDeclarator[31,40]
          id: Identifier[31,32] name="y"
          init: CallExpression[35,40]
            callee: Identifier[35,38] name="foo"
      body[2]: ExpressionStatement[43,50]
        expression: CallExpression[43,49]
          callee: Identifier[43,46] name="bar"
          arguments: Identifier[47,48] name="y"
      body[3]: ExpressionStatement[52,59]
        expression: CallExpression[52,58]
          callee: Identifier[52,55] name="bar"
          arguments: Identifier[56,57] name="y"
  body[1]: WhileStatement[62,123]
    test: Identifier[69,70] name="t"
    body: BlockStatement[72,123]
      body[0]: IfStatement[75,91]
        test: CallExpression[79,83]
          callee: Identifier[79,80] name="x"
          arguments: Identifier[81,82] name="i"
        consequent: BreakStatement[85,91]
      body[1]: ClassDeclaration[93,103]
        id: Identifier[99,100] name="C"
        body: ClassBody[101,103]
      body[2]: ExpressionStatement[105,112]
        expression: CallExpression[105,111]
          callee: Identifier[105,108] name="bar"
          arguments: Identifier[109,110] name="C"
      body[3]: ExpressionStatement[114,121]
        expression: CallExpression[114,120]
          callee: Identifier[114,117] name="bar"
          arguments: Identifier[118,119] name="C"
  body[2]: ForStatement[124,196]
    body: BlockStatement[133,196]
      body[0]: IfStatement[136,160]
        test: Identifier[140,141] name="x"
        consequent: ExpressionStatement[143,147]
          expression: CallExpression[143,146]
            callee: Identifier[143,144] name="q"
        alternate: BreakStatement[154,160]
      body[1]: VariableDeclaration[162,176] kind="let"
        declarations: VariableDeclarator[166,175]
          id: Identifier[166,167] name="y"
          init: CallExpression[170,175]
            callee: Identifier[170,173] name="foo"
      body[2]: ExpressionStatement[178,185]
        expression: CallExpression[178,184]
          callee: Identifier[178,181] name="bar"
          arguments: Identifier[182,183] name="y"
      body[3]: ExpressionStatement[187,194]
        expression: CallExpression[187,193]
          callee: Identifier[187,190] name="bar"
          arguments: Identifier[191,192] name="y"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (x) break;
  let y = foo();
  bar(y);
  bar(y);
}
while (t) {
  if (x(i)) break;
  class C {}
  bar(C);
  bar(C);
}
for (;;) {
  if (x) q(); else break;
  let y = foo();
  bar(y);
  bar(y);
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(x)break;let y=foo();bar(y);bar(y)}while(t){if(x(i))break;class C{}bar(C);bar(C)}for(;;){if(x)q();else break;let y=foo();bar(y);bar(y)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
for(;!x;){let y=foo();bar(y),bar(y)}for(;t&&!x(i);){class C{}bar(C),bar(C)}for(;x;){q();let y=foo();bar(y),bar(y)}
```

## prints {"mode":"copy"}: code

```
for (;;) {
	if (x) break;
	let y = foo();
	bar(y);
	bar(y);
}
while (t) {
	if (x(i)) break;
	class C {}
	bar(C);
	bar(C);
}
for (;;) {
	if (x) q();
	else break;
	let y = foo();
	bar(y);
	bar(y);
}

```

## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] for[24,27] ([28,29] var[29,32] name[33,39] ;[39,40] ;[41,42] )[43,44] {[45,46] name[49,56] .[56,57] name[57,60] ([60,61] ([61,62] name[62,68] ,[68,69] name[70,75] )[75,76] )[76,77] ;[77,78] break[81,86] ;[86,87] }[89,90] }[91,92] function[93,101] name[102,109] ([109,110] name[110,115] )[115,116] {[117,118] for[120,123] ([124,125] var[125,128] name[129,134] =[135,136] num[137,138] ,[138,139] name[140,146] ;[146,147] name[148,153] </>/<=/>=[154,155] num[156,157] ;[157,158] name[159,164] ++/--[164,166] )[166,167] {[168,169] name[172,178] ;[178,179] name[182,189] .[189,190] name[190,193] ([193,194] name[194,199] ,[199,200] name[201,206] )[206,207] ;[207,208] }[210,211] }[212,213] function[214,222] name[223,227] ([227,228] name[228,233] )[233,234] {[235,236] for[238,241] ([242,243] var[243,246] name[247,251] ;[251,252] ;[253,254] )[255,256] {[257,258] name[261,268] .[268,269] name[269,272] ([272,273] ([273,274] name[274,278] ,[278,279] name[280,285] )[285,286] ,[286,287] name[288,292] )[292,293] ;[293,294] break[297,302] ;[302,303] }[305,306] }[307,308] name[309,313] ([313,314] num[314,315] )[315,316] ;[316,317] name[318,325] ([325,326] num[326,327] )[327,328] ;[328,329] name[330,334] ([334,335] num[335,336] )[336,337] ;[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,13] name="loop"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,92]
      body: ForStatement[24,90]
        init: VariableDeclaration[29,39] kind="var"
          declarations: VariableDeclarator[33,39]
            id: Identifier[33,39] name="unread"
        body: BlockStatement[45,90]
          body[0]: ExpressionStatement[49,78]
            expression: CallExpression[49,77]
              callee: MemberExpression[49,60]
                object: Identifier[49,56] name="console"
                property: Identifier[57,60] name="log"
              arguments: SequenceExpression[62,75]
                expressions[0]: Identifier[62,68] name="unread"
                expressions[1]: Identifier[70,75] name="value"
          body[1]: BreakStatement[81,87]
  body[1]: FunctionDeclaration[93,213]
    id: Identifier[102,109] name="counted"
    params: Identifier[110,115] name="value"
    body: BlockStatement[117,213]
      body: ForStatement[120,211]
        init: VariableDeclaration[125,146] kind="var"
          declarations[0]: VariableDeclarator[129,138]
            id: Identifier[129,134] name="count"
            init: Literal[137,138] value=0 raw="0"
          declarations[1]: VariableDeclarator[140,146]
            id: Identifier[140,146] name="unread"
        test: BinaryExpression[148,157] operator="<"
          left: Identifier[148,153] name="count"
          right: Literal[156,157] value=2 raw="2"
        update: UpdateExpression[159,166] operator="++"
          argument: Identifier[159,164] name="count"
        body: BlockStatement[168,211]
          body[0]: ExpressionStatement[172,179]
            expression: Identifier[172,178] name="unread"
          body[1]: ExpressionStatement[182,208]
            expression: CallExpression[182,207]
              callee: MemberExpression[182,193]
                object: Identifier[182,189] name="console"
                property: Identifier[190,193] name="log"
              arguments[0]: Identifier[194,199] name="value"
              arguments[1]: Identifier[201,206] name="count"
  body[2]: FunctionDeclaration[214,308]
    id: Identifier[223,227] name="kept"
    params: Identifier[228,233] name="value"
    body: BlockStatement[235,308]
      body: ForStatement[238,306]
        init: VariableDeclaration[243,251] kind="var"
          declarations: VariableDeclarator[247,251]
            id: Identifier[247,251] name="read"
        body: BlockStatement[257,306]
          body[0]: ExpressionStatement[261,294]
            expression: CallExpression[261,293]
              callee: MemberExpression[261,272]
                object: Identifier[261,268] name="console"
                property: Identifier[269,272] name="log"
              arguments[0]: SequenceExpression[274,285]
                expressions[0]: Identifier[274,278] name="read"
                expressions[1]: Identifier[280,285] name="value"
              arguments[1]: Identifier[288,292] name="read"
          body[1]: BreakStatement[297,303]
  body[3]: ExpressionStatement[309,317]
    expression: CallExpression[309,316]
      callee: Identifier[309,313] name="loop"
      arguments: Literal[314,315] value=1 raw="1"
  body[4]: ExpressionStatement[318,329]
    expression: CallExpression[318,328]
      callee: Identifier[318,325] name="counted"
      arguments: Literal[326,327] value=2 raw="2"
  body[5]: ExpressionStatement[330,338]
    expression: CallExpression[330,337]
      callee: Identifier[330,334] name="kept"
      arguments: Literal[335,336] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function loop(value) {
  for (var unread; ;) {
    console.log((unread, value));
    break;
  }
}
function counted(value) {
  for (var count = 0, unread; count < 2; count++) {
    unread;
    console.log(value, count);
  }
}
function kept(value) {
  for (var read; ;) {
    console.log((read, value), read);
    break;
  }
}
loop(1);
counted(2);
kept(3);
```

## prints {"mode":"minify"}: code

```
function loop(value){for(var unread;;){console.log((unread,value));break}}function counted(value){for(var count=0,unread;count<2;count++){unread;console.log(value,count)}}function kept(value){for(var read;;){console.log((read,value),read);break}}loop(1);counted(2);kept(3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
for(;;){console.log(1);break}for(var count=0;count<2;count++)console.log(2,count);for(var read;;){console.log(3,read);break}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function loop(value){for(;;){console.log(value);break}}function counted(value){for(var count=0;count<2;count++)console.log(value,count)}function kept(value){for(var read;;){console.log(value,read);break}}loop(1),counted(2),kept(3);
```

## prints {"mode":"copy"}: code

```
function loop(value) {
	for (var unread; ; ) {
		console.log((unread, value));
		break;
	}
}
function counted(value) {
	for (var count = 0, unread; count < 2; count++) {
		unread;
		console.log(value, count);
	}
}
function kept(value) {
	for (var read; ; ) {
		console.log((read, value), read);
		break;
	}
}
loop(1);
counted(2);
kept(3);

```

## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] name[22,25] name[26,31] =[32,33] num[34,35] ;[35,36] name[38,43] ++/--[43,45] ;[45,46] return[48,54] {[55,56] name[57,62] }[63,64] ;[64,65] }[66,67] function[68,76] name[77,83] ([83,84] )[84,85] {[86,87] name[89,92] name[93,98] =[99,100] num[101,102] ;[102,103] ++/--[105,107] name[107,112] ;[112,113] return[115,121] {[122,123] name[124,129] }[130,131] ;[131,132] }[133,134] function[135,143] name[144,152] ([152,153] )[153,154] {[155,156] name[158,161] name[162,167] =[168,169] num[170,171] ;[171,172] name[174,179] _=[180,182] num[183,184] ;[184,185] return[187,193] {[194,195] name[196,201] }[202,203] ;[203,204] }[205,206] function[207,215] name[216,228] ([228,229] )[229,230] {[231,232] name[234,237] name[238,243] =[244,245] string[246,249|247,248]="a" ;[249,250] name[252,257] _=[258,260] string[261,264|262,263]="b" ;[264,265] return[267,273] {[274,275] name[276,281] }[282,283] ;[283,284] }[285,286] function[287,295] name[296,304] ([304,305] )[305,306] {[307,308] name[310,313] name[314,319] =[320,321] num[322,323] ;[323,324] name[326,331] ++/--[331,333] ;[333,334] ++/--[336,338] name[338,343] ;[343,344] return[346,352] {[353,354] name[355,360] :[360,361] num[362,363] ,[363,364] name[365,370] }[371,372] ;[372,373] }[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[390,394] .[394,395] name[395,404] ([404,405] [[405,406] name[406,413] ([413,414] )[414,415] ,[415,416] name[417,423] ([423,424] )[424,425] ,[425,426] name[427,435] ([435,436] )[436,437] ,[437,438] name[439,451] ([451,452] )[452,453] ,[453,454] name[455,463] ([463,464] )[464,465] ][465,466] )[466,467] )[468,469] ;[469,470] end=471
```

## parses: tree

```
Program[0,471] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,16] name="postfix"
    body: BlockStatement[19,67]
      body[0]: VariableDeclaration[22,36] kind="let"
        declarations: VariableDeclarator[26,35]
          id: Identifier[26,31] name="count"
          init: Literal[34,35] value=0 raw="0"
      body[1]: ExpressionStatement[38,46]
        expression: UpdateExpression[38,45] operator="++"
          argument: Identifier[38,43] name="count"
      body[2]: ReturnStatement[48,65]
        argument: ObjectExpression[55,64]
          properties: Property[57,62] shorthand kind="init"
            key: Identifier[57,62] name="count"
            value: Identifier[57,62] name="count"
  body[1]: FunctionDeclaration[68,134]
    id: Identifier[77,83] name="prefix"
    body: BlockStatement[86,134]
      body[0]: VariableDeclaration[89,103] kind="let"
        declarations: VariableDeclarator[93,102]
          id: Identifier[93,98] name="count"
          init: Literal[101,102] value=0 raw="0"
      body[1]: ExpressionStatement[105,113]
        expression: UpdateExpression[105,112] prefix operator="++"
          argument: Identifier[107,112] name="count"
      body[2]: ReturnStatement[115,132]
        argument: ObjectExpression[122,131]
          properties: Property[124,129] shorthand kind="init"
            key: Identifier[124,129] name="count"
            value: Identifier[124,129] name="count"
  body[2]: FunctionDeclaration[135,206]
    id: Identifier[144,152] name="compound"
    body: BlockStatement[155,206]
      body[0]: VariableDeclaration[158,172] kind="let"
        declarations: VariableDeclarator[162,171]
          id: Identifier[162,167] name="count"
          init: Literal[170,171] value=2 raw="2"
      body[1]: ExpressionStatement[174,185]
        expression: AssignmentExpression[174,184] operator="*="
          left: Identifier[174,179] name="count"
          right: Literal[183,184] value=3 raw="3"
      body[2]: ReturnStatement[187,204]
        argument: ObjectExpression[194,203]
          properties: Property[196,201] shorthand kind="init"
            key: Identifier[196,201] name="count"
            value: Identifier[196,201] name="count"
  body[3]: FunctionDeclaration[207,286]
    id: Identifier[216,228] name="concatenated"
    body: BlockStatement[231,286]
      body[0]: VariableDeclaration[234,250] kind="let"
        declarations: VariableDeclarator[238,249]
          id: Identifier[238,243] name="count"
          init: Literal[246,249] value="a" raw="\"a\""
      body[1]: ExpressionStatement[252,265]
        expression: AssignmentExpression[252,264] operator="+="
          left: Identifier[252,257] name="count"
          right: Literal[261,264] value="b" raw="\"b\""
      body[2]: ReturnStatement[267,284]
        argument: ObjectExpression[274,283]
          properties: Property[276,281] shorthand kind="init"
            key: Identifier[276,281] name="count"
            value: Identifier[276,281] name="count"
  body[4]: FunctionDeclaration[287,375]
    id: Identifier[296,304] name="repeated"
    body: BlockStatement[307,375]
      body[0]: VariableDeclaration[310,324] kind="let"
        declarations: VariableDeclarator[314,323]
          id: Identifier[314,319] name="count"
          init: Literal[322,323] value=0 raw="0"
      body[1]: ExpressionStatement[326,334]
        expression: UpdateExpression[326,333] operator="++"
          argument: Identifier[326,331] name="count"
      body[2]: ExpressionStatement[336,344]
        expression: UpdateExpression[336,343] prefix operator="++"
          argument: Identifier[338,343] name="count"
      body[3]: ReturnStatement[346,373]
        argument: ObjectExpression[353,372]
          properties[0]: Property[355,363] kind="init"
            key: Identifier[355,360] name="first"
            value: Literal[362,363] value=1 raw="1"
          properties[1]: Property[365,370] shorthand kind="init"
            key: Identifier[365,370] name="count"
            value: Identifier[365,370] name="count"
  body[5]: ExpressionStatement[376,470]
    expression: CallExpression[376,469]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments: CallExpression[390,467]
        callee: MemberExpression[390,404]
          object: Identifier[390,394] name="JSON"
          property: Identifier[395,404] name="stringify"
        arguments: ArrayExpression[405,466]
          elements[0]: CallExpression[406,415]
            callee: Identifier[406,413] name="postfix"
          elements[1]: CallExpression[417,425]
            callee: Identifier[417,423] name="prefix"
          elements[2]: CallExpression[427,437]
            callee: Identifier[427,435] name="compound"
          elements[3]: CallExpression[439,453]
            callee: Identifier[439,451] name="concatenated"
          elements[4]: CallExpression[455,465]
            callee: Identifier[455,463] name="repeated"
```

## prints {"mode":"beautify"}: code

```
function postfix() {
  let count = 0;
  count++;
  return { count: count };
}
function prefix() {
  let count = 0;
  ++count;
  return { count: count };
}
function compound() {
  let count = 2;
  count *= 3;
  return { count: count };
}
function concatenated() {
  let count = "a";
  count += "b";
  return { count: count };
}
function repeated() {
  let count = 0;
  count++;
  ++count;
  return { first: 1, count: count };
}
console.log(
  JSON.stringify([postfix(), prefix(), compound(), concatenated(), repeated()])
);
```

## prints {"mode":"minify"}: code

```
function postfix(){let count=0;count++;return{count:count}}function prefix(){let count=0;++count;return{count:count}}function compound(){let count=2;count*=3;return{count:count}}function concatenated(){let count="a";count+="b";return{count:count}}function repeated(){let count=0;count++;++count;return{first:1,count:count}}console.log(JSON.stringify([postfix(),prefix(),compound(),concatenated(),repeated()]));
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function postfix(){return{count:1}}function prefix(){return{count:1}}function compound(){return{count:6}}function concatenated(){return{count:`ab`}}function repeated(){return{first:1,count:2}}console.log(JSON.stringify([postfix(),prefix(),compound(),concatenated(),repeated()]));
```

## prints {"mode":"minify","compress":{"passes":2},"ecma":2020,"mangle":true}: code

```
function postfix(){return{count:1}}function prefix(){return{count:1}}function compound(){return{count:6}}function concatenated(){return{count:`ab`}}function repeated(){return{first:1,count:2}}console.log(JSON.stringify([postfix(),prefix(),compound(),concatenated(),repeated()]));
```

## prints {"mode":"copy"}: code

```
function postfix() {
	let count = 0;
	count++;
	return { count };
}
function prefix() {
	let count = 0;
	++count;
	return { count };
}
function compound() {
	let count = 2;
	count *= 3;
	return { count };
}
function concatenated() {
	let count = "a";
	count += "b";
	return { count };
}
function repeated() {
	let count = 0;
	count++;
	++count;
	return { first: 1, count };
}
console.log(
	JSON.stringify([postfix(), prefix(), compound(), concatenated(), repeated()])
);

```

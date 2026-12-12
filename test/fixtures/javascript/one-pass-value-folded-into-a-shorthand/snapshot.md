## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] return[54,60] name[61,65] .[65,66] name[66,77] ([77,78] )[78,79] ;[79,80] }[81,82] function[83,91] name[92,96] ([96,97] )[97,98] {[99,100] name[102,105] name[106,111] =[112,113] name[114,118] ([118,119] string[119,122|120,121]="a" )[122,123] ,[123,124] name[127,133] =[134,135] name[136,140] ([140,141] string[141,144|142,143]="b" )[144,145] ;[145,146] return[148,154] {[155,156] name[157,162] ,[162,163] name[164,170] }[171,172] ;[172,173] }[174,175] function[176,184] name[185,192] ([192,193] )[193,194] {[195,196] name[198,201] name[202,207] =[208,209] name[210,214] ([214,215] string[215,218|216,217]="c" )[218,219] ,[219,220] name[223,229] =[230,231] name[232,236] ([236,237] string[237,240|238,239]="d" )[240,241] ;[241,242] return[244,250] {[251,252] name[253,259] ,[259,260] name[261,266] }[267,268] ;[268,269] }[270,271] function[272,280] name[281,287] ([287,288] name[288,292] )[292,293] {[294,295] const[297,302] name[303,308] =[309,310] name[311,315] ([315,316] string[316,319|317,318]="e" )[319,320] ;[320,321] name[323,327] ([327,328] {[328,329] name[330,335] }[336,337] )[337,338] ;[338,339] }[340,341] function[342,350] name[351,356] ([356,357] )[357,358] {[359,360] name[362,365] name[366,371] =[372,373] name[374,378] ([378,379] string[379,382|380,381]="f" )[382,383] ;[383,384] return[386,392] {[393,394] name[395,400] ,[400,401] name[402,406] :[406,407] name[408,413] }[414,415] ;[415,416] }[417,418] name[419,425] ([425,426] function[426,434] ([435,436] name[436,442] )[442,443] {[444,445] name[447,450] .[450,451] name[451,455] ([455,456] name[456,462] .[462,463] name[463,468] )[468,469] ;[469,470] }[471,472] )[472,473] ;[473,474] name[475,482] .[482,483] name[483,486] ([486,487] name[487,491] ([491,492] )[492,493] ,[493,494] name[495,502] ([502,503] )[503,504] ,[504,505] name[506,511] ([511,512] )[512,513] ,[513,514] name[515,518] )[518,519] ;[519,520] end=521
```

## parses: tree

```
Program[0,521] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,82]
    id: Identifier[23,27] name="make"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,82]
      body[0]: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
      body[1]: ReturnStatement[54,80]
        argument: CallExpression[61,79]
          callee: MemberExpression[61,77]
            object: Identifier[61,65] name="name"
            property: Identifier[66,77] name="toUpperCase"
  body[2]: FunctionDeclaration[83,175]
    id: Identifier[92,96] name="pair"
    body: BlockStatement[99,175]
      body[0]: VariableDeclaration[102,146] kind="let"
        declarations[0]: VariableDeclarator[106,123]
          id: Identifier[106,111] name="first"
          init: CallExpression[114,123]
            callee: Identifier[114,118] name="make"
            arguments: Literal[119,122] value="a" raw="\"a\""
        declarations[1]: VariableDeclarator[127,145]
          id: Identifier[127,133] name="second"
          init: CallExpression[136,145]
            callee: Identifier[136,140] name="make"
            arguments: Literal[141,144] value="b" raw="\"b\""
      body[1]: ReturnStatement[148,173]
        argument: ObjectExpression[155,172]
          properties[0]: Property[157,162] shorthand kind="init"
            key: Identifier[157,162] name="first"
            value: Identifier[157,162] name="first"
          properties[1]: Property[164,170] shorthand kind="init"
            key: Identifier[164,170] name="second"
            value: Identifier[164,170] name="second"
  body[3]: FunctionDeclaration[176,271]
    id: Identifier[185,192] name="swapped"
    body: BlockStatement[195,271]
      body[0]: VariableDeclaration[198,242] kind="let"
        declarations[0]: VariableDeclarator[202,219]
          id: Identifier[202,207] name="first"
          init: CallExpression[210,219]
            callee: Identifier[210,214] name="make"
            arguments: Literal[215,218] value="c" raw="\"c\""
        declarations[1]: VariableDeclarator[223,241]
          id: Identifier[223,229] name="second"
          init: CallExpression[232,241]
            callee: Identifier[232,236] name="make"
            arguments: Literal[237,240] value="d" raw="\"d\""
      body[1]: ReturnStatement[244,269]
        argument: ObjectExpression[251,268]
          properties[0]: Property[253,259] shorthand kind="init"
            key: Identifier[253,259] name="second"
            value: Identifier[253,259] name="second"
          properties[1]: Property[261,266] shorthand kind="init"
            key: Identifier[261,266] name="first"
            value: Identifier[261,266] name="first"
  body[4]: FunctionDeclaration[272,341]
    id: Identifier[281,287] name="passed"
    params: Identifier[288,292] name="sink"
    body: BlockStatement[294,341]
      body[0]: VariableDeclaration[297,321] kind="const"
        declarations: VariableDeclarator[303,320]
          id: Identifier[303,308] name="value"
          init: CallExpression[311,320]
            callee: Identifier[311,315] name="make"
            arguments: Literal[316,319] value="e" raw="\"e\""
      body[1]: ExpressionStatement[323,339]
        expression: CallExpression[323,338]
          callee: Identifier[323,327] name="sink"
          arguments: ObjectExpression[328,337]
            properties: Property[330,335] shorthand kind="init"
              key: Identifier[330,335] name="value"
              value: Identifier[330,335] name="value"
  body[5]: FunctionDeclaration[342,418]
    id: Identifier[351,356] name="twice"
    body: BlockStatement[359,418]
      body[0]: VariableDeclaration[362,384] kind="let"
        declarations: VariableDeclarator[366,383]
          id: Identifier[366,371] name="value"
          init: CallExpression[374,383]
            callee: Identifier[374,378] name="make"
            arguments: Literal[379,382] value="f" raw="\"f\""
      body[1]: ReturnStatement[386,416]
        argument: ObjectExpression[393,415]
          properties[0]: Property[395,400] shorthand kind="init"
            key: Identifier[395,400] name="value"
            value: Identifier[395,400] name="value"
          properties[1]: Property[402,413] kind="init"
            key: Identifier[402,406] name="copy"
            value: Identifier[408,413] name="value"
  body[6]: ExpressionStatement[419,474]
    expression: CallExpression[419,473]
      callee: Identifier[419,425] name="passed"
      arguments: FunctionExpression[426,472]
        params: Identifier[436,442] name="object"
        body: BlockStatement[444,472]
          body: ExpressionStatement[447,470]
            expression: CallExpression[447,469]
              callee: MemberExpression[447,455]
                object: Identifier[447,450] name="log"
                property: Identifier[451,455] name="push"
              arguments: MemberExpression[456,468]
                object: Identifier[456,462] name="object"
                property: Identifier[463,468] name="value"
  body[7]: ExpressionStatement[475,520]
    expression: CallExpression[475,519]
      callee: MemberExpression[475,486]
        object: Identifier[475,482] name="console"
        property: Identifier[483,486] name="log"
      arguments[0]: CallExpression[487,493]
        callee: Identifier[487,491] name="pair"
      arguments[1]: CallExpression[495,504]
        callee: Identifier[495,502] name="swapped"
      arguments[2]: CallExpression[506,513]
        callee: Identifier[506,511] name="twice"
      arguments[3]: Identifier[515,518] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(name) {
  log.push(name);
  return name.toUpperCase();
}
function pair() {
  let first = make("a"), second = make("b");
  return { first: first, second: second };
}
function swapped() {
  let first = make("c"), second = make("d");
  return { second: second, first: first };
}
function passed(sink) {
  const value = make("e");
  sink({ value: value });
}
function twice() {
  let value = make("f");
  return { value: value, copy: value };
}
passed(
  function(object) {
    log.push(object.value);
  }
);
console.log(pair(), swapped(), twice(), log);
```

## prints {"mode":"minify"}: code

```
var log=[];function make(name){log.push(name);return name.toUpperCase()}function pair(){let first=make("a"),second=make("b");return{first:first,second:second}}function swapped(){let first=make("c"),second=make("d");return{second:second,first:first}}function passed(sink){const value=make("e");sink({value:value})}function twice(){let value=make("f");return{value:value,copy:value}}passed(function(object){log.push(object.value)});console.log(pair(),swapped(),twice(),log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(name){return log.push(name),name.toUpperCase()}function pair(){return{first:make("a"),second:make("b")}}function swapped(){let first=make("c");return{second:make("d"),first:first}}function passed(sink){sink({value:make("e")})}function twice(){let value=make("f");return{value:value,copy:value}}passed(function(object){log.push(object.value)}),console.log(pair(),swapped(),twice(),log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function make(e){return log.push(e),e.toUpperCase()}function pair(){return{first:make("a"),second:make("b")}}function swapped(){let e=make("c");return{second:make("d"),first:e}}function passed(e){e({value:make("e")})}function twice(){let e=make("f");return{value:e,copy:e}}passed(function(e){log.push(e.value)}),console.log(pair(),swapped(),twice(),log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function make(name) {
	log.push(name);
	return name.toUpperCase();
}
function pair() {
	let first = make("a"),
		second = make("b");
	return { first, second };
}
function swapped() {
	let first = make("c"),
		second = make("d");
	return { second, first };
}
function passed(sink) {
	const value = make("e");
	sink({ value });
}
function twice() {
	let value = make("f");
	return { value, copy: value };
}
passed(function (object) {
	log.push(object.value);
});
console.log(pair(), swapped(), twice(), log);

```

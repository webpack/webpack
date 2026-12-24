## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,87] ([87,88] )[88,89] {[90,91] var[93,96] name[97,102] =[103,104] name[105,109] ([109,110] string[110,117|111,116]="first" )[117,118] ,[118,119] name[122,125] =[126,127] num[128,129] ,[129,130] name[133,137] =[138,139] [[140,141] name[141,146] ,[146,147] name[148,151] ][151,152] ;[152,153] return[155,161] name[162,166] ([166,167] string[167,175|168,174]="second" )[175,176] ,[176,177] name[178,182] ;[182,183] }[184,185] function[186,194] name[195,200] ([200,201] )[201,202] {[203,204] const[206,211] name[212,214] =[215,216] name[217,221] ([221,222] string[222,226|223,225]="id" )[226,227] ,[227,228] name[231,235] =[236,237] string[238,244|239,243]="node" ;[244,245] const[247,252] name[253,257] =[258,259] {[260,261] name[262,264] ,[264,265] name[266,270] }[271,272] ;[272,273] return[275,281] name[282,286] ([286,287] string[287,294|288,293]="added" )[294,295] ,[295,296] name[297,301] ;[301,302] }[303,304] function[305,313] name[314,320] ([320,321] )[321,322] {[323,324] var[326,329] name[330,335] =[336,337] name[338,342] ([342,343] string[343,351|344,350]="nested" )[351,352] ,[352,353] name[356,359] =[360,361] [[362,363] num[363,364] ][364,365] ,[365,366] name[369,373] =[374,375] [[376,377] name[377,382] ,[382,383] name[384,387] ,[387,388] num[389,390] ][390,391] ,[391,392] name[395,400] =[401,402] [[403,404] name[404,408] ,[408,409] num[410,411] ][411,412] ;[412,413] return[415,421] name[422,426] ([426,427] string[427,434|428,433]="after" )[434,435] ,[435,436] name[437,442] ;[442,443] }[444,445] name[446,453] .[453,454] name[454,457] ([457,458] name[458,464] ([464,465] )[465,466] .[466,467] name[467,471] ([471,472] )[472,473] ,[473,474] name[475,480] ([480,481] )[481,482] .[482,483] name[483,487] ,[487,488] name[489,495] ([495,496] )[496,497] .[497,498] name[498,504] ,[504,505] name[506,509] .[509,510] name[510,514] ([514,515] )[515,516] )[516,517] ;[517,518] end=519
```

## parses: tree

```
Program[0,519] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: FunctionDeclaration[72,185]
    id: Identifier[81,87] name="listed"
    body: BlockStatement[90,185]
      body[0]: VariableDeclaration[93,153] kind="var"
        declarations[0]: VariableDeclarator[97,118]
          id: Identifier[97,102] name="first"
          init: CallExpression[105,118]
            callee: Identifier[105,109] name="note"
            arguments: Literal[110,117] value="first" raw="\"first\""
        declarations[1]: VariableDeclarator[122,129]
          id: Identifier[122,125] name="one"
          init: Literal[128,129] value=1 raw="1"
        declarations[2]: VariableDeclarator[133,152]
          id: Identifier[133,137] name="list"
          init: ArrayExpression[140,152]
            elements[0]: Identifier[141,146] name="first"
            elements[1]: Identifier[148,151] name="one"
      body[1]: ReturnStatement[155,183]
        argument: SequenceExpression[162,182]
          expressions[0]: CallExpression[162,176]
            callee: Identifier[162,166] name="note"
            arguments: Literal[167,175] value="second" raw="\"second\""
          expressions[1]: Identifier[178,182] name="list"
  body[3]: FunctionDeclaration[186,304]
    id: Identifier[195,200] name="keyed"
    body: BlockStatement[203,304]
      body[0]: VariableDeclaration[206,245] kind="const"
        declarations[0]: VariableDeclarator[212,227]
          id: Identifier[212,214] name="id"
          init: CallExpression[217,227]
            callee: Identifier[217,221] name="note"
            arguments: Literal[222,226] value="id" raw="\"id\""
        declarations[1]: VariableDeclarator[231,244]
          id: Identifier[231,235] name="type"
          init: Literal[238,244] value="node" raw="\"node\""
      body[1]: VariableDeclaration[247,273] kind="const"
        declarations: VariableDeclarator[253,272]
          id: Identifier[253,257] name="made"
          init: ObjectExpression[260,272]
            properties[0]: Property[262,264] shorthand kind="init"
              key: Identifier[262,264] name="id"
              value: Identifier[262,264] name="id"
            properties[1]: Property[266,270] shorthand kind="init"
              key: Identifier[266,270] name="type"
              value: Identifier[266,270] name="type"
      body[2]: ReturnStatement[275,302]
        argument: SequenceExpression[282,301]
          expressions[0]: CallExpression[282,295]
            callee: Identifier[282,286] name="note"
            arguments: Literal[287,294] value="added" raw="\"added\""
          expressions[1]: Identifier[297,301] name="made"
  body[4]: FunctionDeclaration[305,445]
    id: Identifier[314,320] name="nested"
    body: BlockStatement[323,445]
      body[0]: VariableDeclaration[326,413] kind="var"
        declarations[0]: VariableDeclarator[330,352]
          id: Identifier[330,335] name="first"
          init: CallExpression[338,352]
            callee: Identifier[338,342] name="note"
            arguments: Literal[343,351] value="nested" raw="\"nested\""
        declarations[1]: VariableDeclarator[356,365]
          id: Identifier[356,359] name="one"
          init: ArrayExpression[362,365]
            elements: Literal[363,364] value=1 raw="1"
        declarations[2]: VariableDeclarator[369,391]
          id: Identifier[369,373] name="list"
          init: ArrayExpression[376,391]
            elements[0]: Identifier[377,382] name="first"
            elements[1]: Identifier[384,387] name="one"
            elements[2]: Literal[389,390] value=2 raw="2"
        declarations[3]: VariableDeclarator[395,412]
          id: Identifier[395,400] name="outer"
          init: ArrayExpression[403,412]
            elements[0]: Identifier[404,408] name="list"
            elements[1]: Literal[410,411] value=3 raw="3"
      body[1]: ReturnStatement[415,443]
        argument: SequenceExpression[422,442]
          expressions[0]: CallExpression[422,435]
            callee: Identifier[422,426] name="note"
            arguments: Literal[427,434] value="after" raw="\"after\""
          expressions[1]: Identifier[437,442] name="outer"
  body[5]: ExpressionStatement[446,518]
    expression: CallExpression[446,517]
      callee: MemberExpression[446,457]
        object: Identifier[446,453] name="console"
        property: Identifier[454,457] name="log"
      arguments[0]: CallExpression[458,473]
        callee: MemberExpression[458,471]
          object: CallExpression[458,466]
            callee: Identifier[458,464] name="listed"
          property: Identifier[467,471] name="join"
      arguments[1]: MemberExpression[475,487]
        object: CallExpression[475,482]
          callee: Identifier[475,480] name="keyed"
        property: Identifier[483,487] name="type"
      arguments[2]: MemberExpression[489,504]
        object: CallExpression[489,497]
          callee: Identifier[489,495] name="nested"
        property: Identifier[498,504] name="length"
      arguments[3]: CallExpression[506,516]
        callee: MemberExpression[506,514]
          object: Identifier[506,509] name="log"
          property: Identifier[510,514] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function listed() {
  var first = note("first"), one = 1, list = [first, one];
  return note("second"), list;
}
function keyed() {
  const id = note("id"), type = "node";
  const made = { id: id, type: type };
  return note("added"), made;
}
function nested() {
  var first = note("nested"),
  one = [1],
  list = [first, one, 2],
  outer = [list, 3];
  return note("after"), outer;
}
console.log(listed().join(), keyed().type, nested().length, log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}function listed(){var first=note("first"),one=1,list=[first,one];return note("second"),list}function keyed(){const id=note("id"),type="node";const made={id:id,type:type};return note("added"),made}function nested(){var first=note("nested"),one=[1],list=[first,one,2],outer=[list,3];return note("after"),outer}console.log(listed().join(),keyed().type,nested().length,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function note(e){return log.push(e),e}function listed(){var e=note("first");return note("second"),[e,1]}function keyed(){let e=note("id");return note("added"),{id:e,type:"node"}}function nested(){var e=note("nested");return note("after"),[[e,[1],2],3]}console.log(listed().join(),keyed().type,nested().length,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}console.log(function(){var first=note("first");return note("second"),[first,1]}().join(),function(){let id=note("id");return note("added"),{id:id,type:"node"}}().type,function(){var first=note("nested");return note("after"),[[first,[1],2],3]}().length,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function listed() {
	var first = note("first"),
		one = 1,
		list = [first, one];
	return note("second"), list;
}
function keyed() {
	const id = note("id"),
		type = "node";
	const made = { id, type };
	return note("added"), made;
}
function nested() {
	var first = note("nested"),
		one = [1],
		list = [first, one, 2],
		outer = [list, 3];
	return note("after"), outer;
}
console.log(listed().join(), keyed().type, nested().length, log.join());

```

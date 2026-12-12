## tokenizes: tokens

```
comment[0,98|2,98|0,2]// function[99,107] name[108,112] ([112,113] name[113,117] )[117,118] {[119,120] var[122,125] name[126,127] ;[127,128] for[130,133] ([134,135] var[135,138] name[139,142] in[143,145] name[146,150] )[150,151] {[152,153] var[156,159] name[160,161] =[162,163] name[164,167] ;[167,168] name[171,178] .[178,179] name[179,182] ([182,183] name[183,184] )[184,185] ;[185,186] }[188,189] }[190,191] function[192,200] name[201,206] ([206,207] name[207,208] )[208,209] {[210,211] var[213,216] name[217,218] =[219,220] name[221,222] +/-[223,224] num[225,226] ;[226,227] var[229,232] name[233,234] ;[234,235] return[237,243] name[244,245] ;[245,246] }[247,248] function[249,257] name[258,263] ([263,264] name[264,268] )[268,269] {[270,271] var[273,276] name[277,278] =[279,280] num[281,282] ;[282,283] for[285,288] ([289,290] var[290,293] name[294,297] in[298,300] name[301,305] )[305,306] {[307,308] var[311,314] name[315,316] =[317,318] name[319,322] ;[322,323] name[326,333] .[333,334] name[334,337] ([337,338] name[338,339] )[339,340] ;[340,341] }[343,344] return[346,352] name[353,354] ;[354,355] }[356,357] name[358,362] ([362,363] {[363,364] name[365,366] :[366,367] num[368,369] ,[369,370] name[371,372] :[372,373] num[374,375] }[376,377] )[377,378] ;[378,379] name[380,384] ([384,385] {[385,386] name[387,388] :[388,389] num[390,391] }[392,393] )[393,394] ;[394,395] name[396,403] .[403,404] name[404,407] ([407,408] name[408,413] ([413,414] num[414,415] )[415,416] ,[416,417] name[418,423] ([423,424] num[424,425] )[425,426] ,[426,427] name[428,433] ([433,434] {[434,435] name[436,437] :[437,438] num[439,440] }[441,442] )[442,443] ,[443,444] name[445,450] ([450,451] {[451,452] }[452,453] )[453,454] )[454,455] ;[455,456] end=457
```

## parses: tree

```
Program[0,457] sourceType="module"
  body[0]: FunctionDeclaration[99,191]
    id: Identifier[108,112] name="each"
    params: Identifier[113,117] name="list"
    body: BlockStatement[119,191]
      body[0]: VariableDeclaration[122,128] kind="var"
        declarations: VariableDeclarator[126,127]
          id: Identifier[126,127] name="a"
      body[1]: ForInStatement[130,189]
        left: VariableDeclaration[135,142] kind="var"
          declarations: VariableDeclarator[139,142]
            id: Identifier[139,142] name="key"
        right: Identifier[146,150] name="list"
        body: BlockStatement[152,189]
          body[0]: VariableDeclaration[156,168] kind="var"
            declarations: VariableDeclarator[160,167]
              id: Identifier[160,161] name="a"
              init: Identifier[164,167] name="key"
          body[1]: ExpressionStatement[171,186]
            expression: CallExpression[171,185]
              callee: MemberExpression[171,182]
                object: Identifier[171,178] name="console"
                property: Identifier[179,182] name="log"
              arguments: Identifier[183,184] name="a"
  body[1]: FunctionDeclaration[192,248]
    id: Identifier[201,206] name="after"
    params: Identifier[207,208] name="x"
    body: BlockStatement[210,248]
      body[0]: VariableDeclaration[213,227] kind="var"
        declarations: VariableDeclarator[217,226]
          id: Identifier[217,218] name="a"
          init: BinaryExpression[221,226] operator="+"
            left: Identifier[221,222] name="x"
            right: Literal[225,226] value=1 raw="1"
      body[1]: VariableDeclaration[229,235] kind="var"
        declarations: VariableDeclarator[233,234]
          id: Identifier[233,234] name="a"
      body[2]: ReturnStatement[237,246]
        argument: Identifier[244,245] name="a"
  body[2]: FunctionDeclaration[249,357]
    id: Identifier[258,263] name="twice"
    params: Identifier[264,268] name="list"
    body: BlockStatement[270,357]
      body[0]: VariableDeclaration[273,283] kind="var"
        declarations: VariableDeclarator[277,282]
          id: Identifier[277,278] name="a"
          init: Literal[281,282] value=1 raw="1"
      body[1]: ForInStatement[285,344]
        left: VariableDeclaration[290,297] kind="var"
          declarations: VariableDeclarator[294,297]
            id: Identifier[294,297] name="key"
        right: Identifier[301,305] name="list"
        body: BlockStatement[307,344]
          body[0]: VariableDeclaration[311,323] kind="var"
            declarations: VariableDeclarator[315,322]
              id: Identifier[315,316] name="a"
              init: Identifier[319,322] name="key"
          body[1]: ExpressionStatement[326,341]
            expression: CallExpression[326,340]
              callee: MemberExpression[326,337]
                object: Identifier[326,333] name="console"
                property: Identifier[334,337] name="log"
              arguments: Identifier[338,339] name="a"
      body[2]: ReturnStatement[346,355]
        argument: Identifier[353,354] name="a"
  body[3]: ExpressionStatement[358,379]
    expression: CallExpression[358,378]
      callee: Identifier[358,362] name="each"
      arguments: ObjectExpression[363,377]
        properties[0]: Property[365,369] kind="init"
          key: Identifier[365,366] name="p"
          value: Literal[368,369] value=1 raw="1"
        properties[1]: Property[371,375] kind="init"
          key: Identifier[371,372] name="q"
          value: Literal[374,375] value=2 raw="2"
  body[4]: ExpressionStatement[380,395]
    expression: CallExpression[380,394]
      callee: Identifier[380,384] name="each"
      arguments: ObjectExpression[385,393]
        properties: Property[387,391] kind="init"
          key: Identifier[387,388] name="r"
          value: Literal[390,391] value=3 raw="3"
  body[5]: ExpressionStatement[396,456]
    expression: CallExpression[396,455]
      callee: MemberExpression[396,407]
        object: Identifier[396,403] name="console"
        property: Identifier[404,407] name="log"
      arguments[0]: CallExpression[408,416]
        callee: Identifier[408,413] name="after"
        arguments: Literal[414,415] value=1 raw="1"
      arguments[1]: CallExpression[418,426]
        callee: Identifier[418,423] name="after"
        arguments: Literal[424,425] value=2 raw="2"
      arguments[2]: CallExpression[428,443]
        callee: Identifier[428,433] name="twice"
        arguments: ObjectExpression[434,442]
          properties: Property[436,440] kind="init"
            key: Identifier[436,437] name="s"
            value: Literal[439,440] value=4 raw="4"
      arguments[3]: CallExpression[445,454]
        callee: Identifier[445,450] name="twice"
        arguments: ObjectExpression[451,453]
```

## prints {"mode":"beautify"}: code

```
function each(list) {
  var a;
  for (var key in list) {
    var a = key;
    console.log(a);
  }
}
function after(x) {
  var a = x + 1;
  var a;
  return a;
}
function twice(list) {
  var a = 1;
  for (var key in list) {
    var a = key;
    console.log(a);
  }
  return a;
}
each({ p: 1, q: 2 });
each({ r: 3 });
console.log(after(1), after(2), twice({ s: 4 }), twice({}));
```

## prints {"mode":"minify"}: code

```
function each(list){var a;for(var key in list){var a=key;console.log(a)}}function after(x){var a=x+1;var a;return a}function twice(list){var a=1;for(var key in list){var a=key;console.log(a)}return a}each({p:1,q:2});each({r:3});console.log(after(1),after(2),twice({s:4}),twice({}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function each(list){for(var key in list)console.log(key)}function after(x){return x+1}function twice(list){var a=1;for(var key in list)a=key,console.log(a);return a}each({p:1,q:2}),each({r:3}),console.log(after(1),after(2),twice({s:4}),twice({}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function each(list){for(var key in list)console.log(key)}function after(x){return x+1}function twice(list){var a=1;for(var key in list)a=key,console.log(a);return a}each({p:1,q:2}),each({r:3}),console.log(after(1),after(2),twice({s:4}),twice({}));
```

## prints {"mode":"copy"}: code

```
// A `var` set by one declarator, each other declaration setting nothing, folds into its one read.
function each(list) {
	var a;
	for (var key in list) {
		var a = key;
		console.log(a);
	}
}
function after(x) {
	var a = x + 1;
	var a;
	return a;
}
function twice(list) {
	var a = 1;
	for (var key in list) {
		var a = key;
		console.log(a);
	}
	return a;
}
each({ p: 1, q: 2 });
each({ r: 3 });
console.log(after(1), after(2), twice({ s: 4 }), twice({}));

```

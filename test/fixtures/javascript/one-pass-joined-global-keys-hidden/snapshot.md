## tokenizes: tokens

```
comment[0,79|2,79|0,2]// function[80,88] name[89,95] ([95,96] name[96,99] )[99,100] {[101,102] var[104,107] name[108,109] =[110,111] {[112,113] }[113,114] ;[114,115] name[117,118] [[118,119] name[119,122] ][122,123] =[124,125] num[126,127] ;[127,128] name[130,131] [[131,132] num[132,133] /[134,135] num[136,137] ][137,138] =[139,140] num[141,142] ;[142,143] return[145,151] name[152,158] .[158,159] name[159,163] ([163,164] name[164,165] )[165,166] .[166,167] name[167,171] ([171,172] )[172,173] ;[173,174] }[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,195] ([195,196] string[196,199|197,198]="x" )[199,200] )[200,201] ;[201,202] function[203,211] name[212,218] ([218,219] )[219,220] {[221,222] try[224,227] {[228,229] throw[232,237] string[238,241|239,240]="y" ;[241,242] }[244,245] catch[246,251] ([252,253] name[253,262] )[262,263] {[264,265] var[268,271] name[272,273] =[274,275] {[276,277] }[277,278] ;[278,279] name[282,283] [[283,284] name[284,293] ][293,294] =[295,296] num[297,298] ;[298,299] return[302,308] name[309,315] .[315,316] name[316,320] ([320,321] name[321,322] )[322,323] .[323,324] name[324,328] ([328,329] )[329,330] ;[330,331] }[333,334] }[335,336] name[337,344] .[344,345] name[345,348] ([348,349] name[349,355] ([355,356] )[356,357] )[357,358] ;[358,359] function[360,368] name[369,378] ([378,379] name[379,383] )[383,384] {[385,386] var[388,391] name[392,393] =[394,395] {[396,397] }[397,398] ;[398,399] name[401,405] ([405,406] name[406,410] )[410,411] ;[411,412] name[414,415] [[415,416] name[416,424] ][424,425] =[426,427] num[428,429] ;[429,430] return[432,438] name[439,445] .[445,446] name[446,450] ([450,451] name[451,452] )[452,453] .[453,454] name[454,458] ([458,459] )[459,460] ;[460,461] }[462,463] name[464,471] .[471,472] name[472,475] ([475,476] name[476,485] ([485,486] string[486,506|487,505]="var Infinity = 'z'" )[506,507] )[507,508] ;[508,509] end=510
```

## parses: tree

```
Program[0,510] sourceType="module"
  body[0]: FunctionDeclaration[80,176]
    id: Identifier[89,95] name="hidden"
    params: Identifier[96,99] name="NaN"
    body: BlockStatement[101,176]
      body[0]: VariableDeclaration[104,115] kind="var"
        declarations: VariableDeclarator[108,114]
          id: Identifier[108,109] name="p"
          init: ObjectExpression[112,114]
      body[1]: ExpressionStatement[117,128]
        expression: AssignmentExpression[117,127] operator="="
          left: MemberExpression[117,123] computed
            object: Identifier[117,118] name="p"
            property: Identifier[119,122] name="NaN"
          right: Literal[126,127] value=1 raw="1"
      body[2]: ExpressionStatement[130,143]
        expression: AssignmentExpression[130,142] operator="="
          left: MemberExpression[130,138] computed
            object: Identifier[130,131] name="p"
            property: BinaryExpression[132,137] operator="/"
              left: Literal[132,133] value=0 raw="0"
              right: Literal[136,137] value=0 raw="0"
          right: Literal[141,142] value=2 raw="2"
      body[3]: ReturnStatement[145,174]
        argument: CallExpression[152,173]
          callee: MemberExpression[152,171]
            object: CallExpression[152,166]
              callee: MemberExpression[152,163]
                object: Identifier[152,158] name="Object"
                property: Identifier[159,163] name="keys"
              arguments: Identifier[164,165] name="p"
            property: Identifier[167,171] name="join"
  body[1]: ExpressionStatement[177,202]
    expression: CallExpression[177,201]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: CallExpression[189,200]
        callee: Identifier[189,195] name="hidden"
        arguments: Literal[196,199] value="x" raw="\"x\""
  body[2]: FunctionDeclaration[203,336]
    id: Identifier[212,218] name="caught"
    body: BlockStatement[221,336]
      body: TryStatement[224,334]
        block: BlockStatement[228,245]
          body: ThrowStatement[232,242]
            argument: Literal[238,241] value="y" raw="\"y\""
        handler: CatchClause[246,334]
          param: Identifier[253,262] name="undefined"
          body: BlockStatement[264,334]
            body[0]: VariableDeclaration[268,279] kind="var"
              declarations: VariableDeclarator[272,278]
                id: Identifier[272,273] name="q"
                init: ObjectExpression[276,278]
            body[1]: ExpressionStatement[282,299]
              expression: AssignmentExpression[282,298] operator="="
                left: MemberExpression[282,294] computed
                  object: Identifier[282,283] name="q"
                  property: Identifier[284,293] name="undefined"
                right: Literal[297,298] value=1 raw="1"
            body[2]: ReturnStatement[302,331]
              argument: CallExpression[309,330]
                callee: MemberExpression[309,328]
                  object: CallExpression[309,323]
                    callee: MemberExpression[309,320]
                      object: Identifier[309,315] name="Object"
                      property: Identifier[316,320] name="keys"
                    arguments: Identifier[321,322] name="q"
                  property: Identifier[324,328] name="join"
  body[3]: ExpressionStatement[337,359]
    expression: CallExpression[337,358]
      callee: MemberExpression[337,348]
        object: Identifier[337,344] name="console"
        property: Identifier[345,348] name="log"
      arguments: CallExpression[349,357]
        callee: Identifier[349,355] name="caught"
  body[4]: FunctionDeclaration[360,463]
    id: Identifier[369,378] name="evaluated"
    params: Identifier[379,383] name="code"
    body: BlockStatement[385,463]
      body[0]: VariableDeclaration[388,399] kind="var"
        declarations: VariableDeclarator[392,398]
          id: Identifier[392,393] name="r"
          init: ObjectExpression[396,398]
      body[1]: ExpressionStatement[401,412]
        expression: CallExpression[401,411]
          callee: Identifier[401,405] name="eval"
          arguments: Identifier[406,410] name="code"
      body[2]: ExpressionStatement[414,430]
        expression: AssignmentExpression[414,429] operator="="
          left: MemberExpression[414,425] computed
            object: Identifier[414,415] name="r"
            property: Identifier[416,424] name="Infinity"
          right: Literal[428,429] value=1 raw="1"
      body[3]: ReturnStatement[432,461]
        argument: CallExpression[439,460]
          callee: MemberExpression[439,458]
            object: CallExpression[439,453]
              callee: MemberExpression[439,450]
                object: Identifier[439,445] name="Object"
                property: Identifier[446,450] name="keys"
              arguments: Identifier[451,452] name="r"
            property: Identifier[454,458] name="join"
  body[5]: ExpressionStatement[464,509]
    expression: CallExpression[464,508]
      callee: MemberExpression[464,475]
        object: Identifier[464,471] name="console"
        property: Identifier[472,475] name="log"
      arguments: CallExpression[476,507]
        callee: Identifier[476,485] name="evaluated"
        arguments: Literal[486,506] value="var Infinity = 'z'" raw="\"var Infinity = 'z'\""
```

## prints {"mode":"beautify"}: code

```
function hidden(NaN) {
  var p = {};
  p[NaN] = 1;
  p[0 / 0] = 2;
  return Object.keys(p).join();
}
console.log(hidden("x"));
function caught() {
  try {
    throw "y";
  } catch (undefined) {
    var q = {};
    q[undefined] = 1;
    return Object.keys(q).join();
  }
}
console.log(caught());
function evaluated(code) {
  var r = {};
  eval(code);
  r[Infinity] = 1;
  return Object.keys(r).join();
}
console.log(evaluated("var Infinity = 'z'"));
```

## prints {"mode":"minify"}: code

```
function hidden(NaN){var p={};p[NaN]=1;p[0/0]=2;return Object.keys(p).join()}console.log(hidden("x"));function caught(){try{throw"y"}catch(undefined){var q={};q[undefined]=1;return Object.keys(q).join()}}console.log(caught());function evaluated(code){var r={};eval(code);r[Infinity]=1;return Object.keys(r).join()}console.log(evaluated("var Infinity = 'z'"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function hidden(NaN){var p={};return p[NaN]=1,p[0/0]=2,Object.keys(p).join()}console.log(hidden("x"));function caught(){try{throw"y"}catch(undefined){var q={};return q[undefined]=1,Object.keys(q).join()}}console.log(caught());function evaluated(code){var r={};return eval(code),r[Infinity]=1,Object.keys(r).join()}console.log(evaluated("var Infinity = 'z'"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function hidden(NaN){var p={};return p[NaN]=1,p[0/0]=2,Object.keys(p).join()}console.log(hidden("x"));function caught(){try{throw"y"}catch(undefined){var q={};return q[undefined]=1,Object.keys(q).join()}}console.log(caught());function evaluated(code){var r={};return eval(code),r[Infinity]=1,Object.keys(r).join()}console.log(evaluated("var Infinity = 'z'"));
```

## prints {"mode":"copy"}: code

```
// A binding or a direct `eval` may hide `NaN` or `undefined`: their keys stay.
function hidden(NaN) {
	var p = {};
	p[NaN] = 1;
	p[0 / 0] = 2;
	return Object.keys(p).join();
}
console.log(hidden("x"));
function caught() {
	try {
		throw "y";
	} catch (undefined) {
		var q = {};
		q[undefined] = 1;
		return Object.keys(q).join();
	}
}
console.log(caught());
function evaluated(code) {
	var r = {};
	eval(code);
	r[Infinity] = 1;
	return Object.keys(r).join();
}
console.log(evaluated("var Infinity = 'z'"));

```

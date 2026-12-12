## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] )[17,18] {[19,20] const[22,27] name[28,31] =[32,33] string[34,37|35,36]="x" ;[37,38] ([40,41] {[41,42] [[43,44] name[44,47] ][47,48] :[48,49] name[50,51] .[51,52] name[52,58] }[59,60] =[61,62] name[63,64] )[64,65] ;[65,66] return[68,74] name[75,76] .[76,77] name[77,83] ;[83,84] name[86,89] =[90,91] num[92,93] ;[93,94] }[95,96] function[97,105] name[106,110] ([110,111] name[111,112] )[112,113] {[114,115] const[117,122] name[123,126] =[127,128] string[129,132|130,131]="x" ;[132,133] name[135,138] name[139,144] =[145,146] num[147,148] ;[148,149] ([151,152] {[152,153] [[154,155] name[155,158] ][158,159] :[159,160] name[161,166] }[167,168] =[169,170] name[171,172] )[172,173] ;[173,174] return[176,182] name[183,188] ;[188,189] name[191,194] =[195,196] num[197,198] ;[198,199] }[200,201] function[202,210] name[211,216] ([216,217] name[217,218] )[218,219] {[220,221] const[223,228] name[229,232] =[233,234] string[235,238|236,237]="x" ;[238,239] for[241,244] ([245,246] {[246,247] [[248,249] name[249,252] ][252,253] :[253,254] name[255,256] .[256,257] name[257,263] }[264,265] name[266,268] [[269,270] name[270,271] ][271,272] )[272,273] ;[273,274] return[276,282] name[283,284] .[284,285] name[285,291] ;[291,292] name[294,297] =[298,299] num[300,301] ;[301,302] }[303,304] function[305,313] name[314,323] ([323,324] name[324,325] )[325,326] {[327,328] name[330,333] name[334,335] =[336,337] num[338,339] ;[339,340] if[342,344] ([345,346] false[346,351] )[351,352] ([353,354] {[354,355] name[356,357] }[358,359] =[360,361] name[362,363] )[363,364] ;[364,365] return[367,373] name[374,375] ;[375,376] }[377,378] name[379,386] .[386,387] name[387,390] ([390,391] name[391,397] ([397,398] {[398,399] name[400,401] :[401,402] num[403,404] }[405,406] )[406,407] ,[407,408] name[409,413] ([413,414] {[414,415] name[416,417] :[417,418] num[419,420] }[421,422] )[422,423] ,[423,424] name[425,430] ([430,431] {[431,432] name[433,434] :[434,435] num[436,437] }[438,439] )[439,440] ,[440,441] name[442,451] ([451,452] {[452,453] name[454,455] :[455,456] num[457,458] }[459,460] )[460,461] )[461,462] ;[462,463] end=464
```

## parses: tree

```
Program[0,464] sourceType="module"
  body[0]: FunctionDeclaration[0,96]
    id: Identifier[9,15] name="member"
    params: Identifier[16,17] name="o"
    body: BlockStatement[19,96]
      body[0]: VariableDeclaration[22,38] kind="const"
        declarations: VariableDeclarator[28,37]
          id: Identifier[28,31] name="key"
          init: Literal[34,37] value="x" raw="\"x\""
      body[1]: ExpressionStatement[40,66]
        expression: AssignmentExpression[41,64] operator="="
          left: ObjectPattern[41,60]
            properties: Property[43,58] computed kind="init"
              key: Identifier[44,47] name="key"
              value: MemberExpression[50,58]
                object: Identifier[50,51] name="o"
                property: Identifier[52,58] name="result"
          right: Identifier[63,64] name="o"
      body[2]: ReturnStatement[68,84]
        argument: MemberExpression[75,83]
          object: Identifier[75,76] name="o"
          property: Identifier[77,83] name="result"
      body[3]: ExpressionStatement[86,94]
        expression: AssignmentExpression[86,93] operator="="
          left: Identifier[86,89] name="key"
          right: Literal[92,93] value=1 raw="1"
  body[1]: FunctionDeclaration[97,201]
    id: Identifier[106,110] name="name"
    params: Identifier[111,112] name="o"
    body: BlockStatement[114,201]
      body[0]: VariableDeclaration[117,133] kind="const"
        declarations: VariableDeclarator[123,132]
          id: Identifier[123,126] name="key"
          init: Literal[129,132] value="x" raw="\"x\""
      body[1]: VariableDeclaration[135,149] kind="let"
        declarations: VariableDeclarator[139,148]
          id: Identifier[139,144] name="value"
          init: Literal[147,148] value=0 raw="0"
      body[2]: ExpressionStatement[151,174]
        expression: AssignmentExpression[152,172] operator="="
          left: ObjectPattern[152,168]
            properties: Property[154,166] computed kind="init"
              key: Identifier[155,158] name="key"
              value: Identifier[161,166] name="value"
          right: Identifier[171,172] name="o"
      body[3]: ReturnStatement[176,189]
        argument: Identifier[183,188] name="value"
      body[4]: ExpressionStatement[191,199]
        expression: AssignmentExpression[191,198] operator="="
          left: Identifier[191,194] name="key"
          right: Literal[197,198] value=1 raw="1"
  body[2]: FunctionDeclaration[202,304]
    id: Identifier[211,216] name="forOf"
    params: Identifier[217,218] name="o"
    body: BlockStatement[220,304]
      body[0]: VariableDeclaration[223,239] kind="const"
        declarations: VariableDeclarator[229,238]
          id: Identifier[229,232] name="key"
          init: Literal[235,238] value="x" raw="\"x\""
      body[1]: ForOfStatement[241,274]
        left: ObjectPattern[246,265]
          properties: Property[248,263] computed kind="init"
            key: Identifier[249,252] name="key"
            value: MemberExpression[255,263]
              object: Identifier[255,256] name="o"
              property: Identifier[257,263] name="result"
        right: ArrayExpression[269,272]
          elements: Identifier[270,271] name="o"
        body: EmptyStatement[273,274]
      body[2]: ReturnStatement[276,292]
        argument: MemberExpression[283,291]
          object: Identifier[283,284] name="o"
          property: Identifier[285,291] name="result"
      body[3]: ExpressionStatement[294,302]
        expression: AssignmentExpression[294,301] operator="="
          left: Identifier[294,297] name="key"
          right: Literal[300,301] value=1 raw="1"
  body[3]: FunctionDeclaration[305,378]
    id: Identifier[314,323] name="shorthand"
    params: Identifier[324,325] name="o"
    body: BlockStatement[327,378]
      body[0]: VariableDeclaration[330,340] kind="let"
        declarations: VariableDeclarator[334,339]
          id: Identifier[334,335] name="a"
          init: Literal[338,339] value=1 raw="1"
      body[1]: IfStatement[342,365]
        test: Literal[346,351] value=false raw="false"
        consequent: ExpressionStatement[353,365]
          expression: AssignmentExpression[354,363] operator="="
            left: ObjectPattern[354,359]
              properties: Property[356,357] shorthand kind="init"
                key: Identifier[356,357] name="a"
                value: Identifier[356,357] name="a"
            right: Identifier[362,363] name="o"
      body[2]: ReturnStatement[367,376]
        argument: Identifier[374,375] name="a"
  body[4]: ExpressionStatement[379,463]
    expression: CallExpression[379,462]
      callee: MemberExpression[379,390]
        object: Identifier[379,386] name="console"
        property: Identifier[387,390] name="log"
      arguments[0]: CallExpression[391,407]
        callee: Identifier[391,397] name="member"
        arguments: ObjectExpression[398,406]
          properties: Property[400,404] kind="init"
            key: Identifier[400,401] name="x"
            value: Literal[403,404] value=5 raw="5"
      arguments[1]: CallExpression[409,423]
        callee: Identifier[409,413] name="name"
        arguments: ObjectExpression[414,422]
          properties: Property[416,420] kind="init"
            key: Identifier[416,417] name="x"
            value: Literal[419,420] value=7 raw="7"
      arguments[2]: CallExpression[425,440]
        callee: Identifier[425,430] name="forOf"
        arguments: ObjectExpression[431,439]
          properties: Property[433,437] kind="init"
            key: Identifier[433,434] name="x"
            value: Literal[436,437] value=8 raw="8"
      arguments[3]: CallExpression[442,461]
        callee: Identifier[442,451] name="shorthand"
        arguments: ObjectExpression[452,460]
          properties: Property[454,458] kind="init"
            key: Identifier[454,455] name="a"
            value: Literal[457,458] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function member(o) {
  const key = "x";
  ({ [key]: o.result } = o);
  return o.result;
  key = 1;
}
function name(o) {
  const key = "x";
  let value = 0;
  ({ [key]: value } = o);
  return value;
  key = 1;
}
function forOf(o) {
  const key = "x";
  for ({ [key]: o.result } of [o]) ;
  return o.result;
  key = 1;
}
function shorthand(o) {
  let a = 1;
  if (false) ({ a } = o);
  return a;
}
console.log(
  member({ x: 5 }),
  name({ x: 7 }),
  forOf({ x: 8 }),
  shorthand({ a: 2 })
);
```

## prints {"mode":"minify"}: code

```
function member(o){const key="x";({[key]:o.result}=o);return o.result;key=1}function name(o){const key="x";let value=0;({[key]:value}=o);return value;key=1}function forOf(o){const key="x";for({[key]:o.result}of[o]);return o.result;key=1}function shorthand(o){let a=1;if(false)({a}=o);return a}console.log(member({x:5}),name({x:7}),forOf({x:8}),shorthand({a:2}));
```

## prints {"mode":"minify","compress":{"computedProps":false},"mangle":false}: code

```
function member(o){return({["x"]:o.result}=o),o.result}function name(o){let value=0;return({["x"]:value}=o),value}function forOf(o){for({["x"]:o.result}of[o]);return o.result}function shorthand(o){return 1}console.log(member({x:5}),name({x:7}),forOf({x:8}),shorthand());
```

## prints {"mode":"minify","compress":{"computedProps":false,"deadCode":false},"mangle":true}: code

```
function member(e){return({["x"]:e.result}=e),e.result;key=1}function name(e){let o=0;return({["x"]:o}=e),o;key=1}function forOf(e){for({["x"]:e.result}of[e]);return e.result;key=1}function shorthand(e){return 0&&({a:a}=e),1}console.log(member({x:5}),name({x:7}),forOf({x:8}),shorthand({a:2}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function member(o){return({x:o.result}=o),o.result}function name(o){let value=0;return({x:value}=o),value}function forOf(o){for({x:o.result}of[o]);return o.result}function shorthand(o){return 1}console.log(member({x:5}),name({x:7}),forOf({x:8}),shorthand());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
console.log(function(e){return({x:e.result}=e),e.result}({x:5}),function(){let o=0;return({x:o}={x:7}),o}(),function(e){for({x:e.result}of[e]);return e.result}({x:8}),1);
```

## prints {"mode":"copy"}: code

```
function member(o) {
	const key = "x";
	({ [key]: o.result } = o);
	return o.result;
	key = 1;
}
function name(o) {
	const key = "x";
	let value = 0;
	({ [key]: value } = o);
	return value;
	key = 1;
}
function forOf(o) {
	const key = "x";
	for ({ [key]: o.result } of [o]);
	return o.result;
	key = 1;
}
function shorthand(o) {
	let a = 1;
	if (false) ({ a } = o);
	return a;
}
console.log(member({ x: 5 }), name({ x: 7 }), forOf({ x: 8 }), shorthand({ a: 2 }));

```

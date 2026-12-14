## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] name[27,30] {[31,32] name[33,34] }[35,36] =[37,38] name[39,45] ,[45,46] name[47,48] =[49,50] string[51,54|52,53]="b" ;[54,55] const[57,62] {[63,64] name[65,66] :[66,67] name[68,69] ,[69,70] name[71,72] =[73,74] name[75,82] .[82,83] name[83,86] ([86,87] string[87,96|88,95]="default" )[96,97] ,[97,98] name[99,100] }[101,102] =[103,104] name[105,111] ;[111,112] return[114,120] name[121,122] ;[122,123] }[124,125] function[126,134] name[135,139] ([139,140] name[140,146] )[146,147] {[148,149] const[151,156] {[157,158] name[159,160] ,[160,161] ...[162,165] name[165,169] }[170,171] =[172,173] name[174,180] ;[180,181] const[183,188] {[189,190] [[191,192] name[192,199] .[199,200] name[200,203] ([203,204] string[204,209|205,208]="key" )[209,210] ][210,211] :[211,212] name[213,214] ,[214,215] name[216,217] }[218,219] =[220,221] name[222,228] ;[228,229] const[231,236] {[237,238] name[239,240] :[240,241] {[242,243] name[244,245] }[246,247] }[248,249] =[250,251] name[252,258] ;[258,259] const[261,266] {[267,268] name[269,275] }[276,277] =[278,279] name[280,288] ;[288,289] return[291,297] name[298,302] ;[302,303] }[304,305] function[306,314] name[315,322] ([322,323] )[323,324] {[325,326] try[328,331] {[332,333] const[336,341] {[342,343] name[344,345] }[346,347] =[348,349] null[350,354] ;[354,355] name[358,365] .[365,366] name[366,369] ([369,370] string[370,380|371,379]="no error" )[380,381] ;[381,382] }[384,385] catch[386,391] ([392,393] name[393,398] )[398,399] {[400,401] name[404,411] .[411,412] name[412,415] ([415,416] name[416,421] .[421,422] name[422,426] )[426,427] ;[427,428] }[430,431] }[432,433] name[434,441] .[441,442] name[442,445] ([445,446] name[446,452] ([452,453] {[453,454] }[454,455] )[455,456] ,[456,457] name[458,462] ([462,463] {[463,464] name[465,466] :[466,467] num[468,469] ,[469,470] name[471,472] :[472,473] num[474,475] ,[475,476] name[477,478] :[478,479] {[480,481] }[481,482] }[483,484] )[484,485] )[485,486] ;[486,487] name[488,495] ([495,496] )[496,497] ;[497,498] end=499
```

## parses: tree

```
Program[0,499] sourceType="module"
  body[0]: FunctionDeclaration[0,125]
    id: Identifier[9,15] name="unread"
    params: Identifier[16,22] name="source"
    body: BlockStatement[24,125]
      body[0]: VariableDeclaration[27,55] kind="let"
        declarations[0]: VariableDeclarator[31,45]
          id: ObjectPattern[31,36]
            properties: Property[33,34] shorthand kind="init"
              key: Identifier[33,34] name="a"
              value: Identifier[33,34] name="a"
          init: Identifier[39,45] name="Object"
        declarations[1]: VariableDeclarator[47,54]
          id: Identifier[47,48] name="b"
          init: Literal[51,54] value="b" raw="\"b\""
      body[1]: VariableDeclaration[57,112] kind="const"
        declarations: VariableDeclarator[63,111]
          id: ObjectPattern[63,102]
            properties[0]: Property[65,69] kind="init"
              key: Identifier[65,66] name="c"
              value: Identifier[68,69] name="d"
            properties[1]: Property[71,97] shorthand kind="init"
              key: Identifier[71,72] name="e"
              value: AssignmentPattern[71,97]
                left: Identifier[71,72] name="e"
                right: CallExpression[75,97]
                  callee: MemberExpression[75,86]
                    object: Identifier[75,82] name="console"
                    property: Identifier[83,86] name="log"
                  arguments: Literal[87,96] value="default" raw="\"default\""
            properties[2]: Property[99,100] shorthand kind="init"
              key: Identifier[99,100] name="f"
              value: Identifier[99,100] name="f"
          init: Identifier[105,111] name="source"
      body[2]: ReturnStatement[114,123]
        argument: Identifier[121,122] name="b"
  body[1]: FunctionDeclaration[126,305]
    id: Identifier[135,139] name="kept"
    params: Identifier[140,146] name="source"
    body: BlockStatement[148,305]
      body[0]: VariableDeclaration[151,181] kind="const"
        declarations: VariableDeclarator[157,180]
          id: ObjectPattern[157,171]
            properties[0]: Property[159,160] shorthand kind="init"
              key: Identifier[159,160] name="g"
              value: Identifier[159,160] name="g"
            properties[1]: RestElement[162,169]
              argument: Identifier[165,169] name="rest"
          init: Identifier[174,180] name="source"
      body[1]: VariableDeclaration[183,229] kind="const"
        declarations: VariableDeclarator[189,228]
          id: ObjectPattern[189,219]
            properties[0]: Property[191,214] computed kind="init"
              key: CallExpression[192,210]
                callee: MemberExpression[192,203]
                  object: Identifier[192,199] name="console"
                  property: Identifier[200,203] name="log"
                arguments: Literal[204,209] value="key" raw="\"key\""
              value: Identifier[213,214] name="h"
            properties[1]: Property[216,217] shorthand kind="init"
              key: Identifier[216,217] name="i"
              value: Identifier[216,217] name="i"
          init: Identifier[222,228] name="source"
      body[2]: VariableDeclaration[231,259] kind="const"
        declarations: VariableDeclarator[237,258]
          id: ObjectPattern[237,249]
            properties: Property[239,247] kind="init"
              key: Identifier[239,240] name="j"
              value: ObjectPattern[242,247]
                properties: Property[244,245] shorthand kind="init"
                  key: Identifier[244,245] name="k"
                  value: Identifier[244,245] name="k"
          init: Identifier[252,258] name="source"
      body[3]: VariableDeclaration[261,289] kind="const"
        declarations: VariableDeclarator[267,288]
          id: ObjectPattern[267,277]
            properties: Property[269,275] shorthand kind="init"
              key: Identifier[269,275] name="caller"
              value: Identifier[269,275] name="caller"
          init: Identifier[280,288] name="Function"
      body[4]: ReturnStatement[291,303]
        argument: Identifier[298,302] name="rest"
  body[2]: FunctionDeclaration[306,433]
    id: Identifier[315,322] name="nullish"
    body: BlockStatement[325,433]
      body: TryStatement[328,431]
        block: BlockStatement[332,385]
          body[0]: VariableDeclaration[336,355] kind="const"
            declarations: VariableDeclarator[342,354]
              id: ObjectPattern[342,347]
                properties: Property[344,345] shorthand kind="init"
                  key: Identifier[344,345] name="l"
                  value: Identifier[344,345] name="l"
              init: Literal[350,354] raw="null"
          body[1]: ExpressionStatement[358,382]
            expression: CallExpression[358,381]
              callee: MemberExpression[358,369]
                object: Identifier[358,365] name="console"
                property: Identifier[366,369] name="log"
              arguments: Literal[370,380] value="no error" raw="\"no error\""
        handler: CatchClause[386,431]
          param: Identifier[393,398] name="error"
          body: BlockStatement[400,431]
            body: ExpressionStatement[404,428]
              expression: CallExpression[404,427]
                callee: MemberExpression[404,415]
                  object: Identifier[404,411] name="console"
                  property: Identifier[412,415] name="log"
                arguments: MemberExpression[416,426]
                  object: Identifier[416,421] name="error"
                  property: Identifier[422,426] name="name"
  body[3]: ExpressionStatement[434,487]
    expression: CallExpression[434,486]
      callee: MemberExpression[434,445]
        object: Identifier[434,441] name="console"
        property: Identifier[442,445] name="log"
      arguments[0]: CallExpression[446,456]
        callee: Identifier[446,452] name="unread"
        arguments: ObjectExpression[453,455]
      arguments[1]: CallExpression[458,485]
        callee: Identifier[458,462] name="kept"
        arguments: ObjectExpression[463,484]
          properties[0]: Property[465,469] kind="init"
            key: Identifier[465,466] name="g"
            value: Literal[468,469] value=1 raw="1"
          properties[1]: Property[471,475] kind="init"
            key: Identifier[471,472] name="m"
            value: Literal[474,475] value=2 raw="2"
          properties[2]: Property[477,482] kind="init"
            key: Identifier[477,478] name="j"
            value: ObjectExpression[480,482]
  body[4]: ExpressionStatement[488,498]
    expression: CallExpression[488,497]
      callee: Identifier[488,495] name="nullish"
```

## prints {"mode":"beautify"}: code

```
function unread(source) {
  let { a } = Object, b = "b";
  const { c: d, e = console.log("default"), f } = source;
  return b;
}
function kept(source) {
  const { g, ...rest } = source;
  const { [console.log("key")]: h, i } = source;
  const { j: { k } } = source;
  const { caller } = Function;
  return rest;
}
function nullish() {
  try {
    const { l } = null;
    console.log("no error");
  } catch (error) {
    console.log(error.name);
  }
}
console.log(unread({}), kept({ g: 1, m: 2, j: {} }));
nullish();
```

## prints {"mode":"minify"}: code

```
function unread(source){let{a}=Object,b="b";const{c:d,e=console.log("default"),f}=source;return b}function kept(source){const{g,...rest}=source;const{[console.log("key")]:h,i}=source;const{j:{k}}=source;const{caller}=Function;return rest}function nullish(){try{const{l}=null;console.log("no error")}catch(error){console.log(error.name)}}console.log(unread({}),kept({g:1,m:2,j:{}}));nullish();
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
function unread(source){let{e=console.log("default")}=source;return"b"}function kept(source){let{g,...rest}=source,{[console.log("key")]:h}=source,{j:{}}=source,{caller}=Function;return rest}function nullish(){try{let{}=null;console.log("no error")}catch(error){console.log(error.name)}}console.log(unread({}),kept({g:1,m:2,j:{}})),nullish();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unread(source){let{a}=Object,{c:d,e=console.log("default"),f}=source;return"b"}function kept(source){let{g,...rest}=source,{[console.log("key")]:h,i}=source,{j:{k}}=source,{caller}=Function;return rest}function nullish(){try{let{l}=null;console.log("no error")}catch(error){console.log(error.name)}}console.log(unread({}),kept({g:1,m:2,j:{}})),nullish();
```

## prints {"mode":"copy"}: code

```
function unread(source) {
	let { a } = Object, b = "b";
	const { c: d, e = console.log("default"), f } = source;
	return b;
}
function kept(source) {
	const { g, ...rest } = source;
	const { [console.log("key")]: h, i } = source;
	const { j: { k } } = source;
	const { caller } = Function;
	return rest;
}
function nullish() {
	try {
		const { l } = null;
		console.log("no error");
	} catch (error) {
		console.log(error.name);
	}
}
console.log(unread({}), kept({ g: 1, m: 2, j: {} }));
nullish();

```

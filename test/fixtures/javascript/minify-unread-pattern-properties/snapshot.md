## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] name[27,30] {[31,32] name[33,34] }[35,36] =[37,38] name[39,45] ,[45,46] name[47,48] =[49,50] string[51,54|52,53]="b" ;[54,55] const[57,62] {[63,64] name[65,66] :[66,67] name[68,69] ,[69,70] name[71,72] =[73,74] name[75,82] .[82,83] name[83,86] ([86,87] string[87,96|88,95]="default" )[96,97] ,[97,98] name[99,100] }[101,102] =[103,104] name[105,111] ;[111,112] return[114,120] name[121,122] ;[122,123] }[124,125] function[126,134] name[135,139] ([139,140] name[140,146] )[146,147] {[148,149] const[151,156] {[157,158] name[159,160] ,[160,161] ...[162,165] name[165,169] }[170,171] =[172,173] name[174,180] ;[180,181] const[183,188] {[189,190] [[191,192] name[192,199] .[199,200] name[200,203] ([203,204] string[204,209|205,208]="key" )[209,210] ][210,211] :[211,212] name[213,214] ,[214,215] name[216,217] }[218,219] =[220,221] name[222,228] ;[228,229] const[231,236] {[237,238] name[239,240] :[240,241] {[242,243] name[244,245] }[246,247] }[248,249] =[250,251] name[252,258] ;[258,259] return[261,267] name[268,272] ;[272,273] }[274,275] function[276,284] name[285,292] ([292,293] )[293,294] {[295,296] try[298,301] {[302,303] const[306,311] {[312,313] name[314,315] }[316,317] =[318,319] null[320,324] ;[324,325] name[328,335] .[335,336] name[336,339] ([339,340] string[340,350|341,349]="no error" )[350,351] ;[351,352] }[354,355] catch[356,361] ([362,363] name[363,368] )[368,369] {[370,371] name[374,381] .[381,382] name[382,385] ([385,386] name[386,391] .[391,392] name[392,396] )[396,397] ;[397,398] }[400,401] }[402,403] name[404,411] .[411,412] name[412,415] ([415,416] name[416,422] ([422,423] {[423,424] }[424,425] )[425,426] ,[426,427] name[428,432] ([432,433] {[433,434] name[435,436] :[436,437] num[438,439] ,[439,440] name[441,442] :[442,443] num[444,445] ,[445,446] name[447,448] :[448,449] {[450,451] }[451,452] }[453,454] )[454,455] )[455,456] ;[456,457] name[458,465] ([465,466] )[466,467] ;[467,468] function[469,477] name[478,489] ([489,490] )[490,491] {[492,493] const[495,500] {[501,502] name[503,509] }[510,511] =[512,513] name[514,522] ;[522,523] }[524,525] function[526,534] name[535,543] ([543,544] )[544,545] {[546,547] try[549,552] {[553,554] name[557,568] ([568,569] )[569,570] ;[570,571] name[574,581] .[581,582] name[582,585] ([585,586] string[586,596|587,595]="no error" )[596,597] ;[597,598] }[600,601] catch[602,607] ([608,609] name[609,614] )[614,615] {[616,617] name[620,627] .[627,628] name[628,631] ([631,632] name[632,637] .[637,638] name[638,642] )[642,643] ;[643,644] }[646,647] }[648,649] name[650,658] ([658,659] )[659,660] ;[660,661] end=662
```

## parses: tree

```
Program[0,662] sourceType="module"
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
  body[1]: FunctionDeclaration[126,275]
    id: Identifier[135,139] name="kept"
    params: Identifier[140,146] name="source"
    body: BlockStatement[148,275]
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
      body[3]: ReturnStatement[261,273]
        argument: Identifier[268,272] name="rest"
  body[2]: FunctionDeclaration[276,403]
    id: Identifier[285,292] name="nullish"
    body: BlockStatement[295,403]
      body: TryStatement[298,401]
        block: BlockStatement[302,355]
          body[0]: VariableDeclaration[306,325] kind="const"
            declarations: VariableDeclarator[312,324]
              id: ObjectPattern[312,317]
                properties: Property[314,315] shorthand kind="init"
                  key: Identifier[314,315] name="l"
                  value: Identifier[314,315] name="l"
              init: Literal[320,324] raw="null"
          body[1]: ExpressionStatement[328,352]
            expression: CallExpression[328,351]
              callee: MemberExpression[328,339]
                object: Identifier[328,335] name="console"
                property: Identifier[336,339] name="log"
              arguments: Literal[340,350] value="no error" raw="\"no error\""
        handler: CatchClause[356,401]
          param: Identifier[363,368] name="error"
          body: BlockStatement[370,401]
            body: ExpressionStatement[374,398]
              expression: CallExpression[374,397]
                callee: MemberExpression[374,385]
                  object: Identifier[374,381] name="console"
                  property: Identifier[382,385] name="log"
                arguments: MemberExpression[386,396]
                  object: Identifier[386,391] name="error"
                  property: Identifier[392,396] name="name"
  body[3]: ExpressionStatement[404,457]
    expression: CallExpression[404,456]
      callee: MemberExpression[404,415]
        object: Identifier[404,411] name="console"
        property: Identifier[412,415] name="log"
      arguments[0]: CallExpression[416,426]
        callee: Identifier[416,422] name="unread"
        arguments: ObjectExpression[423,425]
      arguments[1]: CallExpression[428,455]
        callee: Identifier[428,432] name="kept"
        arguments: ObjectExpression[433,454]
          properties[0]: Property[435,439] kind="init"
            key: Identifier[435,436] name="g"
            value: Literal[438,439] value=1 raw="1"
          properties[1]: Property[441,445] kind="init"
            key: Identifier[441,442] name="m"
            value: Literal[444,445] value=2 raw="2"
          properties[2]: Property[447,452] kind="init"
            key: Identifier[447,448] name="j"
            value: ObjectExpression[450,452]
  body[4]: ExpressionStatement[458,468]
    expression: CallExpression[458,467]
      callee: Identifier[458,465] name="nullish"
  body[5]: FunctionDeclaration[469,525]
    id: Identifier[478,489] name="readsCaller"
    body: BlockStatement[492,525]
      body: VariableDeclaration[495,523] kind="const"
        declarations: VariableDeclarator[501,522]
          id: ObjectPattern[501,511]
            properties: Property[503,509] shorthand kind="init"
              key: Identifier[503,509] name="caller"
              value: Identifier[503,509] name="caller"
          init: Identifier[514,522] name="Function"
  body[6]: FunctionDeclaration[526,649]
    id: Identifier[535,543] name="poisoned"
    body: BlockStatement[546,649]
      body: TryStatement[549,647]
        block: BlockStatement[553,601]
          body[0]: ExpressionStatement[557,571]
            expression: CallExpression[557,570]
              callee: Identifier[557,568] name="readsCaller"
          body[1]: ExpressionStatement[574,598]
            expression: CallExpression[574,597]
              callee: MemberExpression[574,585]
                object: Identifier[574,581] name="console"
                property: Identifier[582,585] name="log"
              arguments: Literal[586,596] value="no error" raw="\"no error\""
        handler: CatchClause[602,647]
          param: Identifier[609,614] name="error"
          body: BlockStatement[616,647]
            body: ExpressionStatement[620,644]
              expression: CallExpression[620,643]
                callee: MemberExpression[620,631]
                  object: Identifier[620,627] name="console"
                  property: Identifier[628,631] name="log"
                arguments: MemberExpression[632,642]
                  object: Identifier[632,637] name="error"
                  property: Identifier[638,642] name="name"
  body[7]: ExpressionStatement[650,661]
    expression: CallExpression[650,660]
      callee: Identifier[650,658] name="poisoned"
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
function readsCaller() {
  const { caller } = Function;
}
function poisoned() {
  try {
    readsCaller();
    console.log("no error");
  } catch (error) {
    console.log(error.name);
  }
}
poisoned();
```

## prints {"mode":"minify"}: code

```
function unread(source){let{a}=Object,b="b";const{c:d,e=console.log("default"),f}=source;return b}function kept(source){const{g,...rest}=source;const{[console.log("key")]:h,i}=source;const{j:{k}}=source;return rest}function nullish(){try{const{l}=null;console.log("no error")}catch(error){console.log(error.name)}}console.log(unread({}),kept({g:1,m:2,j:{}}));nullish();function readsCaller(){const{caller}=Function}function poisoned(){try{readsCaller();console.log("no error")}catch(error){console.log(error.name)}}poisoned();
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
function unread(source){let{e=console.log("default")}=source;return"b"}function kept(source){let{g,...rest}=source,{[console.log("key")]:h}=source,{j:{}}=source;return rest}function nullish(){try{let{}=null;console.log("no error")}catch(error){console.log(error.name)}}console.log(unread({}),kept({g:1,m:2,j:{}})),nullish();function readsCaller(){let{caller}=Function}function poisoned(){try{readsCaller(),console.log("no error")}catch(error){console.log(error.name)}}poisoned();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unread(source){let{a}=Object,{c:d,e=console.log("default"),f}=source;return"b"}function kept(source){let{g,...rest}=source,{[console.log("key")]:h,i}=source,{j:{k}}=source;return rest}function nullish(){try{let{l}=null;console.log("no error")}catch(error){console.log(error.name)}}console.log(unread({}),kept({g:1,m:2,j:{}})),nullish();function readsCaller(){let{caller}=Function}function poisoned(){try{readsCaller(),console.log("no error")}catch(error){console.log(error.name)}}poisoned();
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
function readsCaller() {
	const { caller } = Function;
}
function poisoned() {
	try {
		readsCaller();
		console.log("no error");
	} catch (error) {
		console.log(error.name);
	}
}
poisoned();

```

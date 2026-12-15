## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,30] )[30,31] {[32,33] var[35,38] name[39,44] =[45,46] num[47,48] ;[48,49] if[51,53] ([54,55] !/~[55,56] name[56,62] ([62,63] )[63,64] )[64,65] return[66,72] name[73,78] ;[78,79] if[81,83] ([84,85] name[85,91] .[91,92] name[92,99] )[99,100] name[101,106] =[107,108] name[109,115] .[115,116] name[116,120] ([120,121] )[121,122] ;[122,123] name[125,132] .[132,133] name[133,136] ([136,137] string[137,144|138,143]="after" )[144,145] ;[145,146] return[148,154] {[155,156] name[157,162] }[163,164] ;[164,165] }[166,167] for[168,171] ([172,173] const[173,178] name[179,187] name[188,190] [[191,192] false[192,197] ,[197,198] true[199,203] ][203,204] )[204,205] {[206,207] for[209,212] ([213,214] const[214,219] name[220,227] name[228,230] [[231,232] false[232,237] ,[237,238] true[239,243] ][243,244] )[244,245] {[246,247] name[250,257] .[257,258] name[258,261] ([261,262] name[262,268] ([268,269] ([269,270] )[270,271] =>[272,274] name[275,283] ,[283,284] {[285,286] name[290,293] name[294,301] ([301,302] )[302,303] {[304,305] name[306,313] .[313,314] name[314,317] ([317,318] string[318,324|319,323]="test" )[324,325] ;[325,326] return[327,333] name[334,341] ;[341,342] }[343,344] ,[344,345] name[349,353] ([353,354] )[354,355] {[356,357] name[358,365] .[365,366] name[366,369] ([369,370] string[370,376|371,375]="read" )[376,377] ;[377,378] return[379,385] num[386,387] ;[387,388] }[389,390] }[393,394] )[394,395] )[395,396] ;[396,397] }[399,400] }[401,402] end=403
```

## parses: tree

```
Program[0,403] sourceType="module"
  body[0]: FunctionDeclaration[0,167]
    id: Identifier[9,15] name="select"
    params[0]: Identifier[16,22] name="accept"
    params[1]: Identifier[24,30] name="source"
    body: BlockStatement[32,167]
      body[0]: VariableDeclaration[35,49] kind="var"
        declarations: VariableDeclarator[39,48]
          id: Identifier[39,44] name="value"
          init: Literal[47,48] value=1 raw="1"
      body[1]: IfStatement[51,79]
        test: UnaryExpression[55,64] prefix operator="!"
          argument: CallExpression[56,64]
            callee: Identifier[56,62] name="accept"
        consequent: ReturnStatement[66,79]
          argument: Identifier[73,78] name="value"
      body[2]: IfStatement[81,123]
        test: MemberExpression[85,99]
          object: Identifier[85,91] name="source"
          property: Identifier[92,99] name="enabled"
        consequent: ExpressionStatement[101,123]
          expression: AssignmentExpression[101,122] operator="="
            left: Identifier[101,106] name="value"
            right: CallExpression[109,122]
              callee: MemberExpression[109,120]
                object: Identifier[109,115] name="source"
                property: Identifier[116,120] name="read"
      body[3]: ExpressionStatement[125,146]
        expression: CallExpression[125,145]
          callee: MemberExpression[125,136]
            object: Identifier[125,132] name="console"
            property: Identifier[133,136] name="log"
          arguments: Literal[137,144] value="after" raw="\"after\""
      body[4]: ReturnStatement[148,165]
        argument: ObjectExpression[155,164]
          properties: Property[157,162] shorthand kind="init"
            key: Identifier[157,162] name="value"
            value: Identifier[157,162] name="value"
  body[1]: ForOfStatement[168,402]
    left: VariableDeclaration[173,187] kind="const"
      declarations: VariableDeclarator[179,187]
        id: Identifier[179,187] name="accepted"
    right: ArrayExpression[191,204]
      elements[0]: Literal[192,197] value=false raw="false"
      elements[1]: Literal[199,203] value=true raw="true"
    body: BlockStatement[206,402]
      body: ForOfStatement[209,400]
        left: VariableDeclaration[214,227] kind="const"
          declarations: VariableDeclarator[220,227]
            id: Identifier[220,227] name="enabled"
        right: ArrayExpression[231,244]
          elements[0]: Literal[232,237] value=false raw="false"
          elements[1]: Literal[239,243] value=true raw="true"
        body: BlockStatement[246,400]
          body: ExpressionStatement[250,397]
            expression: CallExpression[250,396]
              callee: MemberExpression[250,261]
                object: Identifier[250,257] name="console"
                property: Identifier[258,261] name="log"
              arguments: CallExpression[262,395]
                callee: Identifier[262,268] name="select"
                arguments[0]: ArrowFunctionExpression[269,283] expression
                  body: Identifier[275,283] name="accepted"
                arguments[1]: ObjectExpression[285,394]
                  properties[0]: Property[290,344] kind="get"
                    key: Identifier[294,301] name="enabled"
                    value: FunctionExpression[301,344]
                      body: BlockStatement[304,344]
                        body[0]: ExpressionStatement[306,326]
                          expression: CallExpression[306,325]
                            callee: MemberExpression[306,317]
                              object: Identifier[306,313] name="console"
                              property: Identifier[314,317] name="log"
                            arguments: Literal[318,324] value="test" raw="\"test\""
                        body[1]: ReturnStatement[327,342]
                          argument: Identifier[334,341] name="enabled"
                  properties[1]: Property[349,390] method kind="init"
                    key: Identifier[349,353] name="read"
                    value: FunctionExpression[353,390]
                      body: BlockStatement[356,390]
                        body[0]: ExpressionStatement[358,378]
                          expression: CallExpression[358,377]
                            callee: MemberExpression[358,369]
                              object: Identifier[358,365] name="console"
                              property: Identifier[366,369] name="log"
                            arguments: Literal[370,376] value="read" raw="\"read\""
                        body[1]: ReturnStatement[379,388]
                          argument: Literal[386,387] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function select(accept, source) {
  var value = 1;
  if (!accept()) return value;
  if (source.enabled) value = source.read();
  console.log("after");
  return { value: value };
}
for (const accepted of [false, true]) {
  for (const enabled of [false, true]) {
    console.log(
      select(
        () => accepted,
        {
          get enabled() {
            console.log("test");
            return enabled;
          },
          read() {
            console.log("read");
            return 2;
          }
        }
      )
    );
  }
}
```

## prints {"mode":"minify"}: code

```
function select(accept,source){var value=1;if(!accept())return value;if(source.enabled)value=source.read();console.log("after");return{value:value}}for(const accepted of[false,true]){for(const enabled of[false,true]){console.log(select(()=>accepted,{get enabled(){console.log("test");return enabled},read(){console.log("read");return 2}}))}}
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function select(accept,source){var value=1;return accept()?(source.enabled&&(value=source.read()),console.log("after"),{value:value}):value}for(let accepted of[!1,!0])for(let enabled of[!1,!0])console.log(select(()=>accepted,{get enabled(){return console.log("test"),enabled},read(){return console.log("read"),2}}));
```

## prints {"mode":"copy"}: code

```
function select(accept, source) {
	var value = 1;
	if (!accept()) return value;
	if (source.enabled) value = source.read();
	console.log("after");
	return { value };
}
for (const accepted of [false, true]) {
	for (const enabled of [false, true]) {
		console.log(select(() => accepted, {
			get enabled() { console.log("test"); return enabled; },
			read() { console.log("read"); return 2; }
		}));
	}
}

```

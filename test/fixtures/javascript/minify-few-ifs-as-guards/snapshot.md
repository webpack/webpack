## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] ([40,41] name[41,44] .[44,45] name[45,49] ([49,50] name[50,55] )[55,56] ,[56,57] name[58,63] )[63,64] ;[64,65] function[66,74] name[75,84] ([84,85] name[85,89] ,[89,90] name[91,99] )[99,100] {[101,102] name[104,107] name[108,112] =[113,114] `[115,116] template[116,116] ${[116,118] name[118,122] }[122,123] template[123,125] `[125,126] ;[126,127] if[129,131] ([132,133] !/~[133,134] name[134,142] )[142,143] {[144,145] name[148,152] _=[153,155] string[156,162|157,161]="-min" ;[162,163] }[165,166] name[168,172] _=[173,175] string[176,181|177,180]=".js" ;[181,182] return[184,190] name[191,195] ;[195,196] }[197,198] function[199,207] name[208,213] ([213,214] name[214,217] ,[217,218] name[219,222] )[222,223] {[224,225] for[227,230] ([231,232] const[232,237] name[238,242] in[243,245] name[246,249] )[249,250] {[251,252] if[255,257] ([258,259] name[259,263] ==/!=/===/!==[264,267] name[268,271] )[271,272] continue[273,281] ;[281,282] if[285,287] ([288,289] name[289,292] [[292,293] name[293,297] ][297,298] &&[299,301] name[302,305] )[305,306] name[307,311] ([311,312] name[312,316] )[316,317] ;[317,318] else[321,325] if[326,328] ([329,330] name[330,333] ==/!=/===/!==[334,337] name[338,347] )[347,348] name[349,353] ([353,354] name[354,357] )[357,358] ;[358,359] }[361,362] }[363,364] function[365,373] name[374,380] ([380,381] name[381,386] ,[386,387] name[388,394] )[394,395] {[396,397] ([399,400] name[400,405] ||[406,408] name[409,415] ==/!=/===/!==[416,419] num[420,421] )[421,422] &&[423,425] name[426,430] ([430,431] string[431,439|432,438]="either" )[439,440] ;[440,441] return[443,449] name[450,456] ;[456,457] }[458,459] function[460,468] name[469,475] ([475,476] name[476,480] )[480,481] {[482,483] if[485,487] ([488,489] name[489,493] )[493,494] var[495,498] name[499,505] =[506,507] name[508,512] ([512,513] name[513,517] )[517,518] ;[518,519] }[520,521] name[522,529] .[529,530] name[530,533] ([533,534] name[534,543] ([543,544] string[544,547|545,546]="x" )[547,548] ,[548,549] name[550,559] ([559,560] string[560,563|561,562]="x" ,[563,564] num[565,566] )[566,567] )[567,568] ;[568,569] name[570,575] ([575,576] {[576,577] name[578,579] :[579,580] num[581,582] ,[582,583] name[584,585] :[585,586] num[587,588] ,[588,589] name[590,591] :[591,592] num[593,594] }[595,596] ,[596,597] string[598,601|599,600]="a" )[601,602] ;[602,603] name[604,609] ([609,610] {[610,611] name[612,613] :[613,614] num[615,616] }[617,618] )[618,619] ;[619,620] name[621,627] ([627,628] num[628,629] ,[629,630] num[631,632] )[632,633] ;[633,634] name[635,641] ([641,642] num[642,643] ,[643,644] num[645,646] )[646,647] ;[647,648] name[649,655] ([655,656] num[656,657] ,[657,658] num[659,660] )[660,661] ;[661,662] name[663,669] ([669,670] num[670,671] )[671,672] ;[672,673] name[674,680] ([680,681] num[681,682] )[682,683] ;[683,684] name[685,692] .[692,693] name[693,696] ([696,697] name[697,700] .[700,701] name[701,705] ([705,706] )[706,707] )[707,708] ;[708,709] end=710
```

## parses: tree

```
Program[0,710] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,65] kind="const"
    declarations: VariableDeclarator[22,64]
      id: Identifier[22,26] name="call"
      init: ArrowFunctionExpression[29,64] expression
        params: Identifier[30,35] name="value"
        body: SequenceExpression[41,63]
          expressions[0]: CallExpression[41,56]
            callee: MemberExpression[41,49]
              object: Identifier[41,44] name="log"
              property: Identifier[45,49] name="push"
            arguments: Identifier[50,55] name="value"
          expressions[1]: Identifier[58,63] name="value"
  body[2]: FunctionDeclaration[66,198]
    id: Identifier[75,84] name="defaulted"
    params[0]: Identifier[85,89] name="name"
    params[1]: Identifier[91,99] name="noMinify"
    body: BlockStatement[101,198]
      body[0]: VariableDeclaration[104,127] kind="let"
        declarations: VariableDeclarator[108,126]
          id: Identifier[108,112] name="path"
          init: TemplateLiteral[115,126]
            quasis[0]: TemplateElement[116,116] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[123,125] value={"raw":"/a","cooked":"/a"} tail
            expressions: Identifier[118,122] name="name"
      body[1]: IfStatement[129,166]
        test: UnaryExpression[133,142] prefix operator="!"
          argument: Identifier[134,142] name="noMinify"
        consequent: BlockStatement[144,166]
          body: ExpressionStatement[148,163]
            expression: AssignmentExpression[148,162] operator="+="
              left: Identifier[148,152] name="path"
              right: Literal[156,162] value="-min" raw="\"-min\""
      body[2]: ExpressionStatement[168,182]
        expression: AssignmentExpression[168,181] operator="+="
          left: Identifier[168,172] name="path"
          right: Literal[176,181] value=".js" raw="\".js\""
      body[3]: ReturnStatement[184,196]
        argument: Identifier[191,195] name="path"
  body[3]: FunctionDeclaration[199,364]
    id: Identifier[208,213] name="skips"
    params[0]: Identifier[214,217] name="map"
    params[1]: Identifier[219,222] name="key"
    body: BlockStatement[224,364]
      body: ForInStatement[227,362]
        left: VariableDeclaration[232,242] kind="const"
          declarations: VariableDeclarator[238,242]
            id: Identifier[238,242] name="name"
        right: Identifier[246,249] name="map"
        body: BlockStatement[251,362]
          body[0]: IfStatement[255,282]
            test: BinaryExpression[259,271] operator="==="
              left: Identifier[259,263] name="name"
              right: Identifier[268,271] name="key"
            consequent: ContinueStatement[273,282]
          body[1]: IfStatement[285,359]
            test: LogicalExpression[289,305] operator="&&"
              left: MemberExpression[289,298] computed
                object: Identifier[289,292] name="map"
                property: Identifier[293,297] name="name"
              right: Identifier[302,305] name="key"
            consequent: ExpressionStatement[307,318]
              expression: CallExpression[307,317]
                callee: Identifier[307,311] name="call"
                arguments: Identifier[312,316] name="name"
            alternate: IfStatement[326,359]
              test: BinaryExpression[330,347] operator="!=="
                left: Identifier[330,333] name="key"
                right: Identifier[338,347] name="undefined"
              consequent: ExpressionStatement[349,359]
                expression: CallExpression[349,358]
                  callee: Identifier[349,353] name="call"
                  arguments: Identifier[354,357] name="key"
  body[4]: FunctionDeclaration[365,459]
    id: Identifier[374,380] name="either"
    params[0]: Identifier[381,386] name="first"
    params[1]: Identifier[388,394] name="second"
    body: BlockStatement[396,459]
      body[0]: ExpressionStatement[399,441]
        expression: LogicalExpression[399,440] operator="&&"
          left: LogicalExpression[400,421] operator="||"
            left: Identifier[400,405] name="first"
            right: BinaryExpression[409,421] operator="==="
              left: Identifier[409,415] name="second"
              right: Literal[420,421] value=2 raw="2"
          right: CallExpression[426,440]
            callee: Identifier[426,430] name="call"
            arguments: Literal[431,439] value="either" raw="\"either\""
      body[1]: ReturnStatement[443,457]
        argument: Identifier[450,456] name="second"
  body[5]: FunctionDeclaration[460,521]
    id: Identifier[469,475] name="unread"
    params: Identifier[476,480] name="test"
    body: BlockStatement[482,521]
      body: IfStatement[485,519]
        test: Identifier[489,493] name="test"
        consequent: VariableDeclaration[495,519] kind="var"
          declarations: VariableDeclarator[499,518]
            id: Identifier[499,505] name="result"
            init: CallExpression[508,518]
              callee: Identifier[508,512] name="call"
              arguments: Identifier[513,517] name="test"
  body[6]: ExpressionStatement[522,569]
    expression: CallExpression[522,568]
      callee: MemberExpression[522,533]
        object: Identifier[522,529] name="console"
        property: Identifier[530,533] name="log"
      arguments[0]: CallExpression[534,548]
        callee: Identifier[534,543] name="defaulted"
        arguments: Literal[544,547] value="x" raw="\"x\""
      arguments[1]: CallExpression[550,567]
        callee: Identifier[550,559] name="defaulted"
        arguments[0]: Literal[560,563] value="x" raw="\"x\""
        arguments[1]: Literal[565,566] value=1 raw="1"
  body[7]: ExpressionStatement[570,603]
    expression: CallExpression[570,602]
      callee: Identifier[570,575] name="skips"
      arguments[0]: ObjectExpression[576,596]
        properties[0]: Property[578,582] kind="init"
          key: Identifier[578,579] name="a"
          value: Literal[581,582] value=1 raw="1"
        properties[1]: Property[584,588] kind="init"
          key: Identifier[584,585] name="b"
          value: Literal[587,588] value=0 raw="0"
        properties[2]: Property[590,594] kind="init"
          key: Identifier[590,591] name="c"
          value: Literal[593,594] value=1 raw="1"
      arguments[1]: Literal[598,601] value="a" raw="\"a\""
  body[8]: ExpressionStatement[604,620]
    expression: CallExpression[604,619]
      callee: Identifier[604,609] name="skips"
      arguments: ObjectExpression[610,618]
        properties: Property[612,616] kind="init"
          key: Identifier[612,613] name="a"
          value: Literal[615,616] value=1 raw="1"
  body[9]: ExpressionStatement[621,634]
    expression: CallExpression[621,633]
      callee: Identifier[621,627] name="either"
      arguments[0]: Literal[628,629] value=0 raw="0"
      arguments[1]: Literal[631,632] value=2 raw="2"
  body[10]: ExpressionStatement[635,648]
    expression: CallExpression[635,647]
      callee: Identifier[635,641] name="either"
      arguments[0]: Literal[642,643] value=0 raw="0"
      arguments[1]: Literal[645,646] value=1 raw="1"
  body[11]: ExpressionStatement[649,662]
    expression: CallExpression[649,661]
      callee: Identifier[649,655] name="either"
      arguments[0]: Literal[656,657] value=1 raw="1"
      arguments[1]: Literal[659,660] value=1 raw="1"
  body[12]: ExpressionStatement[663,673]
    expression: CallExpression[663,672]
      callee: Identifier[663,669] name="unread"
      arguments: Literal[670,671] value=0 raw="0"
  body[13]: ExpressionStatement[674,684]
    expression: CallExpression[674,683]
      callee: Identifier[674,680] name="unread"
      arguments: Literal[681,682] value=3 raw="3"
  body[14]: ExpressionStatement[685,709]
    expression: CallExpression[685,708]
      callee: MemberExpression[685,696]
        object: Identifier[685,692] name="console"
        property: Identifier[693,696] name="log"
      arguments: CallExpression[697,707]
        callee: MemberExpression[697,705]
          object: Identifier[697,700] name="log"
          property: Identifier[701,705] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
function defaulted(name, noMinify) {
  let path = `${name}/a`;
  if (!noMinify) {
    path += "-min";
  }
  path += ".js";
  return path;
}
function skips(map, key) {
  for (const name in map) {
    if (name === key) continue;
    if (map[name] && key) call(name); else if (key !== undefined) call(key);
  }
}
function either(first, second) {
  (first || second === 2) && call("either");
  return second;
}
function unread(test) {
  if (test) var result = call(test);
}
console.log(defaulted("x"), defaulted("x", 1));
skips({ a: 1, b: 0, c: 1 }, "a");
skips({ a: 1 });
either(0, 2);
either(0, 1);
either(1, 1);
unread(0);
unread(3);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>(log.push(value),value);function defaulted(name,noMinify){let path=`${name}/a`;if(!noMinify){path+="-min"}path+=".js";return path}function skips(map,key){for(const name in map){if(name===key)continue;if(map[name]&&key)call(name);else if(key!==undefined)call(key)}}function either(first,second){(first||second===2)&&call("either");return second}function unread(test){if(test)var result=call(test)}console.log(defaulted("x"),defaulted("x",1));skips({a:1,b:0,c:1},"a");skips({a:1});either(0,2);either(0,1);either(1,1);unread(0);unread(3);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],call=value=>(log.push(value),value);function defaulted(name,noMinify){let path=`${name}/a`;return noMinify||(path+="-min"),path+=".js"}function skips(map,key){for(let name in map)name!==key&&(map[name]&&key?call(name):key!==void 0&&call(key))}function either(first,second){return!first&&second!==2||call("either"),second}function unread(test){test&&call(test)}console.log(defaulted("x"),defaulted("x",1)),skips({a:1,b:0,c:1},"a"),skips({a:1}),either(0,2),either(0,1),either(1,1),unread(0),unread(3),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
function defaulted(name, noMinify) {
	let path = `${name}/a`;
	if (!noMinify) {
		path += "-min";
	}
	path += ".js";
	return path;
}
function skips(map, key) {
	for (const name in map) {
		if (name === key) continue;
		if (map[name] && key) call(name);
		else if (key !== undefined) call(key);
	}
}
function either(first, second) {
	(first || second === 2) && call("either");
	return second;
}
function unread(test) {
	if (test) var result = call(test);
}
console.log(defaulted("x"), defaulted("x", 1));
skips({ a: 1, b: 0, c: 1 }, "a");
skips({ a: 1 });
either(0, 2);
either(0, 1);
either(1, 1);
unread(0);
unread(3);
console.log(log.join());

```

## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] function[15,23] name[24,29] ([29,30] name[30,35] )[35,36] {[37,38] if[40,42] ([43,44] name[44,49] ==/!=/===/!==[50,52] null[53,57] &&[58,60] name[61,66] )[66,67] name[68,72] .[72,73] name[73,77] ([77,78] string[78,85|79,84]="loose" )[85,86] ;[86,87] }[88,89] function[90,98] name[99,105] ([105,106] name[106,111] )[111,112] {[113,114] return[116,122] name[123,132] ==/!=/===/!==[133,136] name[137,142] &&[143,145] name[146,151] ?[152,153] string[154,159|155,158]="set" :[160,161] string[162,169|163,168]="unset" ;[169,170] }[171,172] function[173,181] name[182,189] ([189,190] name[190,195] )[195,196] {[197,198] return[200,206] !/~[207,208] ([208,209] name[209,214] ==/!=/===/!==[215,218] null[219,223] &&[224,226] name[227,232] )[232,233] ;[233,234] }[235,236] function[237,245] name[246,252] ([252,253] name[253,258] ,[258,259] name[260,265] )[265,266] {[267,268] return[270,276] name[277,282] ==/!=/===/!==[283,285] null[286,290] &&[291,293] name[294,299] &&[300,302] name[303,308] ?[309,310] num[311,312] :[313,314] num[315,316] ;[316,317] }[318,319] function[320,328] name[329,335] ([335,336] name[336,340] )[340,341] {[342,343] var[345,348] name[349,354] =[355,356] num[357,358] ;[358,359] while[361,366] ([367,368] name[368,372] ==/!=/===/!==[373,375] null[376,380] &&[381,383] name[384,388] )[388,389] {[390,391] name[394,399] ++/--[399,401] ;[401,402] name[405,409] =[410,411] name[412,416] .[416,417] name[417,421] ;[421,422] }[424,425] return[427,433] name[434,439] ;[439,440] }[441,442] var[443,446] name[447,453] =[454,455] [[456,457] null[457,461] ,[461,462] name[463,472] ,[472,473] num[474,475] ,[475,476] string[477,479|478,478]="" ,[479,480] string[481,486|482,485]="set" ,[486,487] num[488,489] ][489,490] ;[490,491] name[492,498] .[498,499] name[499,506] ([506,507] name[507,512] )[512,513] ;[513,514] name[515,522] .[522,523] name[523,526] ([526,527] name[529,533] ,[533,534] name[536,542] .[542,543] name[543,546] ([546,547] name[547,553] )[553,554] ,[554,555] name[557,563] .[563,564] name[564,567] ([567,568] name[568,575] )[575,576] ,[576,577] name[579,585] .[585,586] name[586,589] ([589,590] ([590,591] name[591,596] )[596,597] =>[598,600] name[601,607] ([607,608] name[608,613] ,[613,614] num[615,616] )[616,617] )[617,618] ,[618,619] name[621,627] ([627,628] {[628,629] name[630,634] :[634,635] {[636,637] name[638,642] :[642,643] null[644,648] }[649,650] }[651,652] )[652,653] )[654,655] ;[655,656] end=657
```

## parses: tree

```
Program[0,657] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[15,89]
    id: Identifier[24,29] name="loose"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,89]
      body: IfStatement[40,87]
        test: LogicalExpression[44,66] operator="&&"
          left: BinaryExpression[44,57] operator="!="
            left: Identifier[44,49] name="value"
            right: Literal[53,57] raw="null"
          right: Identifier[61,66] name="value"
        consequent: ExpressionStatement[68,87]
          expression: CallExpression[68,86]
            callee: MemberExpression[68,77]
              object: Identifier[68,72] name="seen"
              property: Identifier[73,77] name="push"
            arguments: Literal[78,85] value="loose" raw="\"loose\""
  body[2]: FunctionDeclaration[90,172]
    id: Identifier[99,105] name="strict"
    params: Identifier[106,111] name="value"
    body: BlockStatement[113,172]
      body: ReturnStatement[116,170]
        argument: ConditionalExpression[123,169]
          test: LogicalExpression[123,151] operator="&&"
            left: BinaryExpression[123,142] operator="!=="
              left: Identifier[123,132] name="undefined"
              right: Identifier[137,142] name="value"
            right: Identifier[146,151] name="value"
          consequent: Literal[154,159] value="set" raw="\"set\""
          alternate: Literal[162,169] value="unset" raw="\"unset\""
  body[3]: FunctionDeclaration[173,236]
    id: Identifier[182,189] name="negated"
    params: Identifier[190,195] name="value"
    body: BlockStatement[197,236]
      body: ReturnStatement[200,234]
        argument: UnaryExpression[207,233] prefix operator="!"
          argument: LogicalExpression[209,232] operator="&&"
            left: BinaryExpression[209,223] operator="!=="
              left: Identifier[209,214] name="value"
              right: Literal[219,223] raw="null"
            right: Identifier[227,232] name="value"
  body[4]: FunctionDeclaration[237,319]
    id: Identifier[246,252] name="joined"
    params[0]: Identifier[253,258] name="value"
    params[1]: Identifier[260,265] name="other"
    body: BlockStatement[267,319]
      body: ReturnStatement[270,317]
        argument: ConditionalExpression[277,316]
          test: LogicalExpression[277,308] operator="&&"
            left: LogicalExpression[277,299] operator="&&"
              left: BinaryExpression[277,290] operator="!="
                left: Identifier[277,282] name="value"
                right: Literal[286,290] raw="null"
              right: Identifier[294,299] name="value"
            right: Identifier[303,308] name="other"
          consequent: Literal[311,312] value=1 raw="1"
          alternate: Literal[315,316] value=2 raw="2"
  body[5]: FunctionDeclaration[320,442]
    id: Identifier[329,335] name="looped"
    params: Identifier[336,340] name="node"
    body: BlockStatement[342,442]
      body[0]: VariableDeclaration[345,359] kind="var"
        declarations: VariableDeclarator[349,358]
          id: Identifier[349,354] name="steps"
          init: Literal[357,358] value=0 raw="0"
      body[1]: WhileStatement[361,425]
        test: LogicalExpression[368,388] operator="&&"
          left: BinaryExpression[368,380] operator="!="
            left: Identifier[368,372] name="node"
            right: Literal[376,380] raw="null"
          right: Identifier[384,388] name="node"
        body: BlockStatement[390,425]
          body[0]: ExpressionStatement[394,402]
            expression: UpdateExpression[394,401] operator="++"
              argument: Identifier[394,399] name="steps"
          body[1]: ExpressionStatement[405,422]
            expression: AssignmentExpression[405,421] operator="="
              left: Identifier[405,409] name="node"
              right: MemberExpression[412,421]
                object: Identifier[412,416] name="node"
                property: Identifier[417,421] name="next"
      body[2]: ReturnStatement[427,440]
        argument: Identifier[434,439] name="steps"
  body[6]: VariableDeclaration[443,491] kind="var"
    declarations: VariableDeclarator[447,490]
      id: Identifier[447,453] name="values"
      init: ArrayExpression[456,490]
        elements[0]: Literal[457,461] raw="null"
        elements[1]: Identifier[463,472] name="undefined"
        elements[2]: Literal[474,475] value=0 raw="0"
        elements[3]: Literal[477,479] raw="\"\""
        elements[4]: Literal[481,486] value="set" raw="\"set\""
        elements[5]: Literal[488,489] value=2 raw="2"
  body[7]: ExpressionStatement[492,514]
    expression: CallExpression[492,513]
      callee: MemberExpression[492,506]
        object: Identifier[492,498] name="values"
        property: Identifier[499,506] name="forEach"
      arguments: Identifier[507,512] name="loose"
  body[8]: ExpressionStatement[515,656]
    expression: CallExpression[515,655]
      callee: MemberExpression[515,526]
        object: Identifier[515,522] name="console"
        property: Identifier[523,526] name="log"
      arguments[0]: Identifier[529,533] name="seen"
      arguments[1]: CallExpression[536,554]
        callee: MemberExpression[536,546]
          object: Identifier[536,542] name="values"
          property: Identifier[543,546] name="map"
        arguments: Identifier[547,553] name="strict"
      arguments[2]: CallExpression[557,576]
        callee: MemberExpression[557,567]
          object: Identifier[557,563] name="values"
          property: Identifier[564,567] name="map"
        arguments: Identifier[568,575] name="negated"
      arguments[3]: CallExpression[579,618]
        callee: MemberExpression[579,589]
          object: Identifier[579,585] name="values"
          property: Identifier[586,589] name="map"
        arguments: ArrowFunctionExpression[590,617] expression
          params: Identifier[591,596] name="value"
          body: CallExpression[601,617]
            callee: Identifier[601,607] name="joined"
            arguments[0]: Identifier[608,613] name="value"
            arguments[1]: Literal[615,616] value=1 raw="1"
      arguments[4]: CallExpression[621,653]
        callee: Identifier[621,627] name="looped"
        arguments: ObjectExpression[628,652]
          properties: Property[630,650] kind="init"
            key: Identifier[630,634] name="next"
            value: ObjectExpression[636,650]
              properties: Property[638,648] kind="init"
                key: Identifier[638,642] name="next"
                value: Literal[644,648] raw="null"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function loose(value) {
  if (value != null && value) seen.push("loose");
}
function strict(value) {
  return undefined !== value && value ? "set" : "unset";
}
function negated(value) {
  return !(value !== null && value);
}
function joined(value, other) {
  return value != null && value && other ? 1 : 2;
}
function looped(node) {
  var steps = 0;
  while (node != null && node) {
    steps++;
    node = node.next;
  }
  return steps;
}
var values = [null, undefined, 0, "", "set", 2];
values.forEach(loose);
console.log(
  seen,
  values.map(strict),
  values.map(negated),
  values.map((value) => joined(value, 1)),
  looped({ next: { next: null } })
);
```

## prints {"mode":"minify"}: code

```
var seen=[];function loose(value){if(value!=null&&value)seen.push("loose")}function strict(value){return undefined!==value&&value?"set":"unset"}function negated(value){return!(value!==null&&value)}function joined(value,other){return value!=null&&value&&other?1:2}function looped(node){var steps=0;while(node!=null&&node){steps++;node=node.next}return steps}var values=[null,undefined,0,"","set",2];values.forEach(loose);console.log(seen,values.map(strict),values.map(negated),values.map(value=>joined(value,1)),looped({next:{next:null}}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function loose(value){value&&seen.push("loose")}function strict(value){return value?"set":"unset"}function negated(value){return!value}function joined(value,other){return value&&other?1:2}function looped(node){for(var steps=0;node;)steps++,node=node.next;return steps}var values=[null,void 0,0,"","set",2];values.forEach(loose),console.log(seen,values.map(strict),values.map(negated),values.map(value=>joined(value,1)),looped({next:{next:null}}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];function loose(e){e&&seen.push("loose")}function strict(e){return e?"set":"unset"}function negated(e){return!e}function joined(e,n){return e&&n?1:2}function looped(e){for(var n=0;e;)n++,e=e.next;return n}var values=[null,void 0,0,"","set",2];values.forEach(loose),console.log(seen,values.map(strict),values.map(negated),values.map(e=>joined(e,1)),looped({next:{next:null}}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var seen=[];function loose(value){value&&seen.push(`loose`)}function strict(value){return value?`set`:`unset`}function negated(value){return!value}function joined(value,other){return value&&other?1:2}function looped(node){for(var steps=0;node;)steps++,node=node.next;return steps}var values=[null,void 0,0,``,`set`,2];values.forEach(loose),console.log(seen,values.map(strict),values.map(negated),values.map(value=>joined(value,1)),looped({next:{next:null}}));
```

## prints {"mode":"copy"}: code

```
var seen = [];
function loose(value) {
	if (value != null && value) seen.push("loose");
}
function strict(value) {
	return undefined !== value && value ? "set" : "unset";
}
function negated(value) {
	return !(value !== null && value);
}
function joined(value, other) {
	return value != null && value && other ? 1 : 2;
}
function looped(node) {
	var steps = 0;
	while (node != null && node) {
		steps++;
		node = node.next;
	}
	return steps;
}
var values = [null, undefined, 0, "", "set", 2];
values.forEach(loose);
console.log(
	seen,
	values.map(strict),
	values.map(negated),
	values.map((value) => joined(value, 1)),
	looped({ next: { next: null } })
);

```

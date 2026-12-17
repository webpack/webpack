## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] name[16,17] ;[17,18] const[19,24] name[25,26] =[27,28] ([29,30] )[30,31] =>[32,34] name[35,36] ;[36,37] function[38,46] name[47,48] ([48,49] )[49,50] {[51,52] return[54,60] name[61,62] ;[62,63] }[64,65] const[66,71] name[72,73] =[74,75] num[76,77] ,[77,78] name[80,81] =[82,83] num[84,85] ,[85,86] name[88,89] =[90,91] num[92,93] ;[93,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,108] ,[108,109] name[110,111] ,[111,112] name[113,114] ,[114,115] name[116,117] ([117,118] )[118,119] ,[119,120] name[121,122] ([122,123] )[123,124] ,[124,125] name[126,127] ([127,128] )[128,129] )[129,130] ;[130,131] function[133,141] name[142,147] ([147,148] )[148,149] {[150,151] const[153,158] name[159,163] =[164,165] ([166,167] )[167,168] =>[169,171] name[172,177] ;[177,178] name[180,187] .[187,188] name[188,191] ([191,192] name[192,196] ([196,197] )[197,198] )[198,199] ;[199,200] const[202,207] name[208,213] =[214,215] num[216,217] ;[217,218] }[219,220] try[221,224] {[225,226] name[228,233] ([233,234] )[234,235] ;[235,236] }[237,238] catch[239,244] ([245,246] name[246,247] )[247,248] {[249,250] name[252,259] .[259,260] name[260,263] ([263,264] name[264,265] .[265,266] name[266,270] )[270,271] ;[271,272] }[273,274] function[276,284] name[285,291] ([291,292] )[292,293] {[294,295] function[297,305] name[306,310] ([310,311] )[311,312] {[313,314] return[317,323] name[324,329] ;[329,330] }[332,333] const[335,340] name[341,346] =[347,348] name[349,353] ([353,354] )[354,355] ;[355,356] return[358,364] name[365,370] ;[370,371] }[372,373] try[374,377] {[378,379] name[381,388] .[388,389] name[389,392] ([392,393] name[393,399] ([399,400] )[400,401] )[401,402] ;[402,403] }[404,405] catch[406,411] ([412,413] name[413,414] )[414,415] {[416,417] name[419,426] .[426,427] name[427,430] ([430,431] name[431,432] .[432,433] name[433,437] )[437,438] ;[438,439] }[440,441] function[443,451] name[452,461] ([461,462] name[462,465] )[465,466] {[467,468] function[470,478] name[479,483] ([483,484] )[484,485] {[486,487] return[490,496] name[497,502] ;[502,503] }[505,506] name[508,511] ([511,512] )[512,513] ;[513,514] const[516,521] name[522,527] =[528,529] num[530,531] ;[531,532] return[534,540] name[541,545] ([545,546] )[546,547] ;[547,548] }[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,572] ([572,573] function[573,581] ([582,583] )[583,584] {[585,586] }[586,587] )[587,588] )[588,589] ;[589,590] function[592,600] name[601,607] ([607,608] name[608,613] )[613,614] {[615,616] function[618,626] name[627,631] ([631,632] )[632,633] {[634,635] return[638,644] name[645,650] ;[650,651] }[653,654] return[656,662] name[663,667] ([667,668] )[668,669] ;[669,670] }[671,672] name[673,680] .[680,681] name[681,684] ([684,685] name[685,691] ([691,692] string[692,699|693,698]="Hello" )[699,700] )[700,701] ;[701,702] end=703
```

## parses: tree

```
Program[0,703] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,17] expression
        body: Identifier[16,17] name="x"
  body[1]: VariableDeclaration[19,37] kind="const"
    declarations: VariableDeclarator[25,36]
      id: Identifier[25,26] name="g"
      init: ArrowFunctionExpression[29,36] expression
        body: Identifier[35,36] name="y"
  body[2]: FunctionDeclaration[38,65]
    id: Identifier[47,48] name="h"
    body: BlockStatement[51,65]
      body: ReturnStatement[54,63]
        argument: Identifier[61,62] name="z"
  body[3]: VariableDeclaration[66,94] kind="const"
    declarations[0]: VariableDeclarator[72,77]
      id: Identifier[72,73] name="x"
      init: Literal[76,77] value=2 raw="2"
    declarations[1]: VariableDeclarator[80,85]
      id: Identifier[80,81] name="y"
      init: Literal[84,85] value=3 raw="3"
    declarations[2]: VariableDeclarator[88,93]
      id: Identifier[88,89] name="z"
      init: Literal[92,93] value=4 raw="4"
  body[4]: ExpressionStatement[95,131]
    expression: CallExpression[95,130]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments[0]: Identifier[107,108] name="x"
      arguments[1]: Identifier[110,111] name="y"
      arguments[2]: Identifier[113,114] name="z"
      arguments[3]: CallExpression[116,119]
        callee: Identifier[116,117] name="f"
      arguments[4]: CallExpression[121,124]
        callee: Identifier[121,122] name="g"
      arguments[5]: CallExpression[126,129]
        callee: Identifier[126,127] name="h"
  body[5]: FunctionDeclaration[133,220]
    id: Identifier[142,147] name="early"
    body: BlockStatement[150,220]
      body[0]: VariableDeclaration[153,178] kind="const"
        declarations: VariableDeclarator[159,177]
          id: Identifier[159,163] name="read"
          init: ArrowFunctionExpression[166,177] expression
            body: Identifier[172,177] name="value"
      body[1]: ExpressionStatement[180,200]
        expression: CallExpression[180,199]
          callee: MemberExpression[180,191]
            object: Identifier[180,187] name="console"
            property: Identifier[188,191] name="log"
          arguments: CallExpression[192,198]
            callee: Identifier[192,196] name="read"
      body[2]: VariableDeclaration[202,218] kind="const"
        declarations: VariableDeclarator[208,217]
          id: Identifier[208,213] name="value"
          init: Literal[216,217] value=1 raw="1"
  body[6]: TryStatement[221,274]
    block: BlockStatement[225,238]
      body: ExpressionStatement[228,236]
        expression: CallExpression[228,235]
          callee: Identifier[228,233] name="early"
    handler: CatchClause[239,274]
      param: Identifier[246,247] name="e"
      body: BlockStatement[249,274]
        body: ExpressionStatement[252,272]
          expression: CallExpression[252,271]
            callee: MemberExpression[252,263]
              object: Identifier[252,259] name="console"
              property: Identifier[260,263] name="log"
            arguments: MemberExpression[264,270]
              object: Identifier[264,265] name="e"
              property: Identifier[266,270] name="name"
  body[7]: FunctionDeclaration[276,373]
    id: Identifier[285,291] name="inInit"
    body: BlockStatement[294,373]
      body[0]: FunctionDeclaration[297,333]
        id: Identifier[306,310] name="read"
        body: BlockStatement[313,333]
          body: ReturnStatement[317,330]
            argument: Identifier[324,329] name="value"
      body[1]: VariableDeclaration[335,356] kind="const"
        declarations: VariableDeclarator[341,355]
          id: Identifier[341,346] name="value"
          init: CallExpression[349,355]
            callee: Identifier[349,353] name="read"
      body[2]: ReturnStatement[358,371]
        argument: Identifier[365,370] name="value"
  body[8]: TryStatement[374,441]
    block: BlockStatement[378,405]
      body: ExpressionStatement[381,403]
        expression: CallExpression[381,402]
          callee: MemberExpression[381,392]
            object: Identifier[381,388] name="console"
            property: Identifier[389,392] name="log"
          arguments: CallExpression[393,401]
            callee: Identifier[393,399] name="inInit"
    handler: CatchClause[406,441]
      param: Identifier[413,414] name="e"
      body: BlockStatement[416,441]
        body: ExpressionStatement[419,439]
          expression: CallExpression[419,438]
            callee: MemberExpression[419,430]
              object: Identifier[419,426] name="console"
              property: Identifier[427,430] name="log"
            arguments: MemberExpression[431,437]
              object: Identifier[431,432] name="e"
              property: Identifier[433,437] name="name"
  body[9]: FunctionDeclaration[443,550]
    id: Identifier[452,461] name="afterCall"
    params: Identifier[462,465] name="run"
    body: BlockStatement[467,550]
      body[0]: FunctionDeclaration[470,506]
        id: Identifier[479,483] name="read"
        body: BlockStatement[486,506]
          body: ReturnStatement[490,503]
            argument: Identifier[497,502] name="value"
      body[1]: ExpressionStatement[508,514]
        expression: CallExpression[508,513]
          callee: Identifier[508,511] name="run"
      body[2]: VariableDeclaration[516,532] kind="const"
        declarations: VariableDeclarator[522,531]
          id: Identifier[522,527] name="value"
          init: Literal[530,531] value=5 raw="5"
      body[3]: ReturnStatement[534,548]
        argument: CallExpression[541,547]
          callee: Identifier[541,545] name="read"
  body[10]: ExpressionStatement[551,590]
    expression: CallExpression[551,589]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments: CallExpression[563,588]
        callee: Identifier[563,572] name="afterCall"
        arguments: FunctionExpression[573,587]
          body: BlockStatement[585,587]
  body[11]: FunctionDeclaration[592,672]
    id: Identifier[601,607] name="passed"
    params: Identifier[608,613] name="value"
    body: BlockStatement[615,672]
      body[0]: FunctionDeclaration[618,654]
        id: Identifier[627,631] name="read"
        body: BlockStatement[634,654]
          body: ReturnStatement[638,651]
            argument: Identifier[645,650] name="value"
      body[1]: ReturnStatement[656,670]
        argument: CallExpression[663,669]
          callee: Identifier[663,667] name="read"
  body[12]: ExpressionStatement[673,702]
    expression: CallExpression[673,701]
      callee: MemberExpression[673,684]
        object: Identifier[673,680] name="console"
        property: Identifier[681,684] name="log"
      arguments: CallExpression[685,700]
        callee: Identifier[685,691] name="passed"
        arguments: Literal[692,699] value="Hello" raw="\"Hello\""
```

## prints {"mode":"beautify"}: code

```
const f = () => x;
const g = () => y;
function h() {
  return z;
}
const x = 2, y = 3, z = 4;
console.log(x, y, z, f(), g(), h());

function early() {
  const read = () => value;
  console.log(read());
  const value = 1;
}
try {
  early();
} catch (e) {
  console.log(e.name);
}

function inInit() {
  function read() {
    return value;
  }
  const value = read();
  return value;
}
try {
  console.log(inInit());
} catch (e) {
  console.log(e.name);
}

function afterCall(run) {
  function read() {
    return value;
  }
  run();
  const value = 5;
  return read();
}
console.log(afterCall(function () {}));

function passed(value) {
  function read() {
    return value;
  }
  return read();
}
console.log(passed("Hello"));
```

## prints {"mode":"minify"}: code

```
const f=()=>x;const g=()=>y;function h(){return z}const x=2,y=3,z=4;console.log(x,y,z,f(),g(),h());function early(){const read=()=>value;console.log(read());const value=1}try{early()}catch(e){console.log(e.name)}function inInit(){function read(){return value}const value=read();return value}try{console.log(inInit())}catch(e){console.log(e.name)}function afterCall(run){function read(){return value}run();const value=5;return read()}console.log(afterCall(function(){}));function passed(value){function read(){return value}return read()}console.log(passed("Hello"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(2,3,4,2,3,4);try{console.log(value);let value=1}catch(e){console.log(e.name)}try{console.log(function(){let value=value;return value}())}catch(e){console.log(e.name)}console.log(function(run){run();let value=5;return value}(function(){})),console.log("Hello");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const f=()=>x,g=()=>y;function h(){return z}const x=2,y=3,z=4;console.log(2,3,4,f(),g(),h());function early(){console.log(value);let value=1}try{early()}catch(e){console.log(e.name)}function inInit(){let value=value;return value}try{console.log(inInit())}catch(e){console.log(e.name)}function afterCall(run){run();let value=5;return value}console.log(afterCall(function(){}));function passed(value){return value}console.log(passed("Hello"));
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
console.log(2,3,4,2,3,4);try{console.log(n);let n=1}catch(n){console.log(n.name)}try{console.log(function(){let n=n;return n}())}catch(n){console.log(n.name)}console.log(function(n){n();let e=5;return e}(function(){})),console.log("Hello");
```

## prints {"mode":"copy"}: code

```
const f = () => x;
const g = () => y;
function h() {
	return z;
}
const x = 2,
	y = 3,
	z = 4;
console.log(x, y, z, f(), g(), h());

function early() {
	const read = () => value;
	console.log(read());
	const value = 1;
}
try {
	early();
} catch (e) {
	console.log(e.name);
}

function inInit() {
	function read() {
		return value;
	}
	const value = read();
	return value;
}
try {
	console.log(inInit());
} catch (e) {
	console.log(e.name);
}

function afterCall(run) {
	function read() {
		return value;
	}
	run();
	const value = 5;
	return read();
}
console.log(afterCall(function () {}));

function passed(value) {
	function read() {
		return value;
	}
	return read();
}
console.log(passed("Hello"));

```

## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] const[20,25] name[26,30] =[31,32] ([33,34] )[34,35] =>[36,38] ([39,40] name[40,47] .[47,48] name[48,51] ([51,52] string[52,58|53,57]="made" )[58,59] ,[59,60] num[61,62] )[62,63] ;[63,64] var[66,69] name[70,76] =[77,78] {[79,80] name[81,86] :[86,87] name[88,92] ?.[92,94] ([94,95] )[95,96] }[97,98] ;[98,99] return[101,107] name[108,114] .[114,115] name[115,120] ;[120,121] }[122,123] name[124,131] .[131,132] name[132,135] ([135,136] name[136,141] ([141,142] )[142,143] )[143,144] ;[144,145] function[147,155] name[156,164] ([164,165] )[165,166] {[167,168] function[170,178] name[179,182] ([182,183] name[183,184] )[184,185] {[186,187] name[190,197] .[197,198] name[198,201] ([201,202] string[202,207|203,206]="add" ,[207,208] name[209,210] )[210,211] ;[211,212] return[215,221] name[222,223] +/-[224,225] num[226,227] ;[227,228] }[230,231] return[233,239] [[240,241] name[241,244] ?.[244,246] ([246,247] num[247,248] )[248,249] ][249,250] ;[250,251] }[252,253] name[254,261] .[261,262] name[262,265] ([265,266] name[266,274] ([274,275] )[275,276] [[276,277] num[277,278] ][278,279] )[279,280] ;[280,281] function[283,291] name[292,299] ([299,300] )[300,301] {[302,303] const[305,310] name[311,315] =[316,317] ([318,319] )[319,320] =>[321,323] ([324,325] {[325,326] name[327,328] :[328,329] num[330,331] }[332,333] )[333,334] ;[334,335] return[337,343] name[344,348] ?.[348,350] ([350,351] )[351,352] .[352,353] name[353,354] ;[354,355] }[356,357] name[358,365] .[365,366] name[366,369] ([369,370] name[370,377] ([377,378] )[378,379] )[379,380] ;[380,381] function[383,391] name[392,396] ([396,397] )[397,398] {[399,400] name[402,405] name[406,410] =[411,412] ([413,414] )[414,415] =>[416,418] num[419,421] ;[421,422] return[424,430] [[431,432] name[432,436] ?.[436,438] ([438,439] )[439,440] ,[440,441] typeof[442,448] name[449,453] ][453,454] ;[454,455] }[456,457] name[458,465] .[465,466] name[466,469] ([469,470] name[470,474] ([474,475] )[475,476] .[476,477] name[477,481] ([481,482] )[482,483] )[483,484] ;[484,485] end=486
```

## parses: tree

```
Program[0,486] sourceType="module"
  body[0]: FunctionDeclaration[0,123]
    id: Identifier[9,14] name="plain"
    body: BlockStatement[17,123]
      body[0]: VariableDeclaration[20,64] kind="const"
        declarations: VariableDeclarator[26,63]
          id: Identifier[26,30] name="make"
          init: ArrowFunctionExpression[33,63] expression
            body: SequenceExpression[40,62]
              expressions[0]: CallExpression[40,59]
                callee: MemberExpression[40,51]
                  object: Identifier[40,47] name="console"
                  property: Identifier[48,51] name="log"
                arguments: Literal[52,58] value="made" raw="\"made\""
              expressions[1]: Literal[61,62] value=2 raw="2"
      body[1]: VariableDeclaration[66,99] kind="var"
        declarations: VariableDeclarator[70,98]
          id: Identifier[70,76] name="holder"
          init: ObjectExpression[79,98]
            properties: Property[81,96] kind="init"
              key: Identifier[81,86] name="value"
              value: ChainExpression[88,96]
                expression: CallExpression[88,96] optional
                  callee: Identifier[88,92] name="make"
      body[2]: ReturnStatement[101,121]
        argument: MemberExpression[108,120]
          object: Identifier[108,114] name="holder"
          property: Identifier[115,120] name="value"
  body[1]: ExpressionStatement[124,145]
    expression: CallExpression[124,144]
      callee: MemberExpression[124,135]
        object: Identifier[124,131] name="console"
        property: Identifier[132,135] name="log"
      arguments: CallExpression[136,143]
        callee: Identifier[136,141] name="plain"
  body[2]: FunctionDeclaration[147,253]
    id: Identifier[156,164] name="declared"
    body: BlockStatement[167,253]
      body[0]: FunctionDeclaration[170,231]
        id: Identifier[179,182] name="add"
        params: Identifier[183,184] name="a"
        body: BlockStatement[186,231]
          body[0]: ExpressionStatement[190,212]
            expression: CallExpression[190,211]
              callee: MemberExpression[190,201]
                object: Identifier[190,197] name="console"
                property: Identifier[198,201] name="log"
              arguments[0]: Literal[202,207] value="add" raw="\"add\""
              arguments[1]: Identifier[209,210] name="a"
          body[1]: ReturnStatement[215,228]
            argument: BinaryExpression[222,227] operator="+"
              left: Identifier[222,223] name="a"
              right: Literal[226,227] value=1 raw="1"
      body[1]: ReturnStatement[233,251]
        argument: ArrayExpression[240,250]
          elements: ChainExpression[241,249]
            expression: CallExpression[241,249] optional
              callee: Identifier[241,244] name="add"
              arguments: Literal[247,248] value=4 raw="4"
  body[3]: ExpressionStatement[254,281]
    expression: CallExpression[254,280]
      callee: MemberExpression[254,265]
        object: Identifier[254,261] name="console"
        property: Identifier[262,265] name="log"
      arguments: MemberExpression[266,279] computed
        object: CallExpression[266,276]
          callee: Identifier[266,274] name="declared"
        property: Literal[277,278] value=0 raw="0"
  body[4]: FunctionDeclaration[283,357]
    id: Identifier[292,299] name="chained"
    body: BlockStatement[302,357]
      body[0]: VariableDeclaration[305,335] kind="const"
        declarations: VariableDeclarator[311,334]
          id: Identifier[311,315] name="make"
          init: ArrowFunctionExpression[318,334] expression
            body: ObjectExpression[325,333]
              properties: Property[327,331] kind="init"
                key: Identifier[327,328] name="x"
                value: Literal[330,331] value=3 raw="3"
      body[1]: ReturnStatement[337,355]
        argument: ChainExpression[344,354]
          expression: MemberExpression[344,354]
            object: CallExpression[344,352] optional
              callee: Identifier[344,348] name="make"
            property: Identifier[353,354] name="x"
  body[5]: ExpressionStatement[358,381]
    expression: CallExpression[358,380]
      callee: MemberExpression[358,369]
        object: Identifier[358,365] name="console"
        property: Identifier[366,369] name="log"
      arguments: CallExpression[370,379]
        callee: Identifier[370,377] name="chained"
  body[6]: FunctionDeclaration[383,457]
    id: Identifier[392,396] name="kept"
    body: BlockStatement[399,457]
      body[0]: VariableDeclaration[402,422] kind="let"
        declarations: VariableDeclarator[406,421]
          id: Identifier[406,410] name="make"
          init: ArrowFunctionExpression[413,421] expression
            body: Literal[419,421] value=12 raw="12"
      body[1]: ReturnStatement[424,455]
        argument: ArrayExpression[431,454]
          elements[0]: ChainExpression[432,440]
            expression: CallExpression[432,440] optional
              callee: Identifier[432,436] name="make"
          elements[1]: UnaryExpression[442,453] prefix operator="typeof"
            argument: Identifier[449,453] name="make"
  body[7]: ExpressionStatement[458,485]
    expression: CallExpression[458,484]
      callee: MemberExpression[458,469]
        object: Identifier[458,465] name="console"
        property: Identifier[466,469] name="log"
      arguments: CallExpression[470,483]
        callee: MemberExpression[470,481]
          object: CallExpression[470,476]
            callee: Identifier[470,474] name="kept"
          property: Identifier[477,481] name="join"
```

## prints {"mode":"beautify"}: code

```
function plain() {
  const make = () => (console.log("made"), 2);
  var holder = { value: make?.() };
  return holder.value;
}
console.log(plain());

function declared() {
  function add(a) {
    console.log("add", a);
    return a + 1;
  }
  return [add?.(4)];
}
console.log(declared()[0]);

function chained() {
  const make = () => ({ x: 3 });
  return make?.().x;
}
console.log(chained());

function kept() {
  let make = () => 12;
  return [make?.(), typeof make];
}
console.log(kept().join());
```

## prints {"mode":"minify"}: code

```
function plain(){const make=()=>(console.log("made"),2);var holder={value:make?.()};return holder.value}console.log(plain());function declared(){function add(a){console.log("add",a);return a+1}return[add?.(4)]}console.log(declared()[0]);function chained(){const make=()=>({x:3});return make?.().x}console.log(chained());function kept(){let make=()=>12;return[make?.(),typeof make]}console.log(kept().join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log({value:(console.log("made"),2)}.value),console.log([function(a){return console.log("add",a),a+1}?.(4)][0]),console.log((()=>({x:3}))().x),console.log(function(){let make=()=>12;return[make?.(),"function"]}().join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plain(){return{value:(console.log("made"),2)}.value}console.log(plain());function declared(){return[function(a){return console.log("add",a),a+1}?.(4)]}console.log(declared()[0]);function chained(){return(()=>({x:3}))().x}console.log(chained());function kept(){let make=()=>12;return[make?.(),"function"]}console.log(kept().join());
```

## prints {"mode":"copy"}: code

```
function plain() {
	const make = () => (console.log("made"), 2);
	var holder = { value: make?.() };
	return holder.value;
}
console.log(plain());

function declared() {
	function add(a) {
		console.log("add", a);
		return a + 1;
	}
	return [add?.(4)];
}
console.log(declared()[0]);

function chained() {
	const make = () => ({ x: 3 });
	return make?.().x;
}
console.log(chained());

function kept() {
	let make = () => 12;
	return [make?.(), typeof make];
}
console.log(kept().join());

```

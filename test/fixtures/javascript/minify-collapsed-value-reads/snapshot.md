## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,35] ,[35,36] name[37,41] )[41,42] {[43,44] name[46,49] name[50,54] =[55,56] name[57,61] ([61,62] )[62,63] ;[63,64] name[66,69] name[70,75] =[76,77] name[78,85] .[85,86] name[86,91] ;[91,92] name[94,97] name[98,102] =[103,104] name[105,110] ?[111,112] num[113,114] :[115,116] name[117,122] ;[122,123] const[125,130] name[131,137] =[138,139] name[140,144] ?[145,146] string[147,153|148,152]="flag" :[154,155] name[156,160] ;[160,161] return[163,169] name[170,176] ;[176,177] }[178,179] function[180,188] name[189,193] ([193,194] )[194,195] {[196,197] name[199,202] .[202,203] name[203,207] ([207,208] string[208,214|209,213]="made" )[214,215] ;[215,216] return[218,224] string[225,237|226,236]="made value" ;[237,238] }[239,240] name[241,244] .[244,245] name[245,249] ([249,250] name[250,254] ([254,255] {[255,256] name[257,262] :[262,263] num[264,265] }[266,267] ,[267,268] name[269,273] )[273,274] ,[274,275] name[276,280] ([280,281] {[281,282] name[283,288] :[288,289] num[290,291] }[292,293] ,[293,294] name[295,299] )[299,300] ,[300,301] name[302,306] ([306,307] {[307,308] }[308,309] ,[309,310] name[311,315] )[315,316] )[316,317] ;[317,318] name[319,326] .[326,327] name[327,330] ([330,331] name[331,334] .[334,335] name[335,339] ([339,340] )[340,341] )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,179]
    id: Identifier[23,27] name="pick"
    params[0]: Identifier[28,35] name="options"
    params[1]: Identifier[37,41] name="make"
    body: BlockStatement[43,179]
      body[0]: VariableDeclaration[46,64] kind="let"
        declarations: VariableDeclarator[50,63]
          id: Identifier[50,54] name="made"
          init: CallExpression[57,63]
            callee: Identifier[57,61] name="make"
      body[1]: VariableDeclaration[66,92] kind="let"
        declarations: VariableDeclarator[70,91]
          id: Identifier[70,75] name="value"
          init: MemberExpression[78,91]
            object: Identifier[78,85] name="options"
            property: Identifier[86,91] name="value"
      body[2]: VariableDeclaration[94,123] kind="let"
        declarations: VariableDeclarator[98,122]
          id: Identifier[98,102] name="flag"
          init: ConditionalExpression[105,122]
            test: Identifier[105,110] name="value"
            consequent: Literal[113,114] value=2 raw="2"
            alternate: Identifier[117,122] name="value"
      body[3]: VariableDeclaration[125,161] kind="const"
        declarations: VariableDeclarator[131,160]
          id: Identifier[131,137] name="result"
          init: ConditionalExpression[140,160]
            test: Identifier[140,144] name="flag"
            consequent: Literal[147,153] value="flag" raw="\"flag\""
            alternate: Identifier[156,160] name="made"
      body[4]: ReturnStatement[163,177]
        argument: Identifier[170,176] name="result"
  body[2]: FunctionDeclaration[180,240]
    id: Identifier[189,193] name="make"
    body: BlockStatement[196,240]
      body[0]: ExpressionStatement[199,216]
        expression: CallExpression[199,215]
          callee: MemberExpression[199,207]
            object: Identifier[199,202] name="log"
            property: Identifier[203,207] name="push"
          arguments: Literal[208,214] value="made" raw="\"made\""
      body[1]: ReturnStatement[218,238]
        argument: Literal[225,237] value="made value" raw="\"made value\""
  body[3]: ExpressionStatement[241,318]
    expression: CallExpression[241,317]
      callee: MemberExpression[241,249]
        object: Identifier[241,244] name="log"
        property: Identifier[245,249] name="push"
      arguments[0]: CallExpression[250,274]
        callee: Identifier[250,254] name="pick"
        arguments[0]: ObjectExpression[255,267]
          properties: Property[257,265] kind="init"
            key: Identifier[257,262] name="value"
            value: Literal[264,265] value=1 raw="1"
        arguments[1]: Identifier[269,273] name="make"
      arguments[1]: CallExpression[276,300]
        callee: Identifier[276,280] name="pick"
        arguments[0]: ObjectExpression[281,293]
          properties: Property[283,291] kind="init"
            key: Identifier[283,288] name="value"
            value: Literal[290,291] value=0 raw="0"
        arguments[1]: Identifier[295,299] name="make"
      arguments[2]: CallExpression[302,316]
        callee: Identifier[302,306] name="pick"
        arguments[0]: ObjectExpression[307,309]
        arguments[1]: Identifier[311,315] name="make"
  body[4]: ExpressionStatement[319,343]
    expression: CallExpression[319,342]
      callee: MemberExpression[319,330]
        object: Identifier[319,326] name="console"
        property: Identifier[327,330] name="log"
      arguments: CallExpression[331,341]
        callee: MemberExpression[331,339]
          object: Identifier[331,334] name="log"
          property: Identifier[335,339] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function pick(options, make) {
  let made = make();
  let value = options.value;
  let flag = value ? 2 : value;
  const result = flag ? "flag" : made;
  return result;
}
function make() {
  log.push("made");
  return "made value";
}
log.push(pick({ value: 1 }, make), pick({ value: 0 }, make), pick({}, make));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function pick(options,make){let made=make();let value=options.value;let flag=value?2:value;const result=flag?"flag":made;return result}function make(){log.push("made");return"made value"}log.push(pick({value:1},make),pick({value:0},make),pick({},make));console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function pick(options,make){let made=make(),value=options.value;return value&&2?"flag":made}function make(){log.push("made");return"made value"}log.push(pick({value:1},make),pick({value:0},make),pick({},make)),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function pick(options,make){let made=make(),value=options.value;return value&&2?`flag`:made}function make(){log.push(`made`);return`made value`}log.push(pick({value:1},make),pick({value:0},make),pick({},make)),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function pick(options, make) {
	let made = make();
	let value = options.value;
	let flag = value ? 2 : value;
	const result = flag ? "flag" : made;
	return result;
}
function make() {
	log.push("made");
	return "made value";
}
log.push(pick({ value: 1 }, make), pick({ value: 0 }, make), pick({}, make));
console.log(log.join());

```

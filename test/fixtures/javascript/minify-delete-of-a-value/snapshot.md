## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] return[54,60] name[61,65] ;[65,66] }[67,68] var[69,72] name[73,74] =[75,76] {[77,78] name[79,80] :[80,81] num[82,83] }[84,85] ;[85,86] name[87,90] .[90,91] name[91,95] ([95,96] delete[98,104] ([105,106] name[106,110] ([110,111] string[111,119|112,118]="binary" )[119,120] +/-[121,122] num[123,124] )[124,125] ,[125,126] delete[128,134] !/~[135,136] name[136,140] ([140,141] string[141,148|142,147]="unary" )[148,149] ,[149,150] delete[152,158] ([159,160] name[160,164] ([164,165] string[165,178|166,177]="conditional" )[178,179] ?[180,181] num[182,183] :[184,185] num[186,187] )[187,188] ,[188,189] delete[191,197] name[198,202] ([202,203] string[203,209|204,208]="call" )[209,210] ,[210,211] delete[213,219] new[220,223] name[224,230] ([230,231] name[231,235] ([235,236] string[236,241|237,240]="new" )[241,242] )[242,243] ,[243,244] delete[246,252] ([253,254] name[254,258] ([258,259] string[259,265|260,264]="left" )[265,266] &&[267,269] name[270,274] ([274,275] string[275,282|276,281]="right" )[282,283] )[283,284] ,[284,285] delete[287,293] name[294,295] .[295,296] name[296,297] ,[297,298] string[300,303|301,302]="a" in[304,306] name[307,308] )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[324,327] .[327,328] name[328,332] ([332,333] )[333,334] )[334,335] ;[335,336] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,27] name="step"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,68]
      body[0]: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
      body[1]: ReturnStatement[54,66]
        argument: Identifier[61,65] name="name"
  body[2]: VariableDeclaration[69,86] kind="var"
    declarations: VariableDeclarator[73,85]
      id: Identifier[73,74] name="o"
      init: ObjectExpression[77,85]
        properties: Property[79,83] kind="init"
          key: Identifier[79,80] name="a"
          value: Literal[82,83] value=1 raw="1"
  body[3]: ExpressionStatement[87,311]
    expression: CallExpression[87,310]
      callee: MemberExpression[87,95]
        object: Identifier[87,90] name="log"
        property: Identifier[91,95] name="push"
      arguments[0]: UnaryExpression[98,125] prefix operator="delete"
        argument: BinaryExpression[106,124] operator="+"
          left: CallExpression[106,120]
            callee: Identifier[106,110] name="step"
            arguments: Literal[111,119] value="binary" raw="\"binary\""
          right: Literal[123,124] value=1 raw="1"
      arguments[1]: UnaryExpression[128,149] prefix operator="delete"
        argument: UnaryExpression[135,149] prefix operator="!"
          argument: CallExpression[136,149]
            callee: Identifier[136,140] name="step"
            arguments: Literal[141,148] value="unary" raw="\"unary\""
      arguments[2]: UnaryExpression[152,188] prefix operator="delete"
        argument: ConditionalExpression[160,187]
          test: CallExpression[160,179]
            callee: Identifier[160,164] name="step"
            arguments: Literal[165,178] value="conditional" raw="\"conditional\""
          consequent: Literal[182,183] value=1 raw="1"
          alternate: Literal[186,187] value=2 raw="2"
      arguments[3]: UnaryExpression[191,210] prefix operator="delete"
        argument: CallExpression[198,210]
          callee: Identifier[198,202] name="step"
          arguments: Literal[203,209] value="call" raw="\"call\""
      arguments[4]: UnaryExpression[213,243] prefix operator="delete"
        argument: NewExpression[220,243]
          callee: Identifier[224,230] name="Object"
          arguments: CallExpression[231,242]
            callee: Identifier[231,235] name="step"
            arguments: Literal[236,241] value="new" raw="\"new\""
      arguments[5]: UnaryExpression[246,284] prefix operator="delete"
        argument: LogicalExpression[254,283] operator="&&"
          left: CallExpression[254,266]
            callee: Identifier[254,258] name="step"
            arguments: Literal[259,265] value="left" raw="\"left\""
          right: CallExpression[270,283]
            callee: Identifier[270,274] name="step"
            arguments: Literal[275,282] value="right" raw="\"right\""
      arguments[6]: UnaryExpression[287,297] prefix operator="delete"
        argument: MemberExpression[294,297]
          object: Identifier[294,295] name="o"
          property: Identifier[296,297] name="a"
      arguments[7]: BinaryExpression[300,308] operator="in"
        left: Literal[300,303] value="a" raw="\"a\""
        right: Identifier[307,308] name="o"
  body[4]: ExpressionStatement[312,336]
    expression: CallExpression[312,335]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments: CallExpression[324,334]
        callee: MemberExpression[324,332]
          object: Identifier[324,327] name="log"
          property: Identifier[328,332] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function step(name) {
  log.push(name);
  return name;
}
var o = { a: 1 };
log.push(
  delete (step("binary") + 1),
  delete !step("unary"),
  delete (step("conditional") ? 1 : 2),
  delete step("call"),
  delete new Object(step("new")),
  delete (step("left") && step("right")),
  delete o.a,
  "a" in o
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function step(name){log.push(name);return name}var o={a:1};log.push(delete(step("binary")+1),delete!step("unary"),delete(step("conditional")?1:2),delete step("call"),delete new Object(step("new")),delete(step("left")&&step("right")),delete o.a,"a"in o);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function step(name){return log.push(name),name}var o={a:1};log.push((step("binary")+1,!0),(step("unary"),!0),(step("conditional"),!0),(step("call"),!0),(step("new"),!0),(step("left")&&step("right"),!0),delete o.a,"a"in o),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function step(name){return log.push(name),name}var o={a:1};log.push((step(`binary`)+1,!0),(step(`unary`),!0),(step(`conditional`),!0),(step(`call`),!0),(step(`new`),!0),(step(`left`)&&step(`right`),!0),delete o.a,`a`in o),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function step(name) {
	log.push(name);
	return name;
}
var o = { a: 1 };
log.push(
	delete (step("binary") + 1),
	delete !step("unary"),
	delete (step("conditional") ? 1 : 2),
	delete step("call"),
	delete new Object(step("new")),
	delete (step("left") && step("right")),
	delete o.a,
	"a" in o
);
console.log(log.join());

```

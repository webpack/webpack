## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,25|13,24]="longKeyName" ;[25,26] const[27,32] name[33,38] =[39,40] string[41,45|42,44]="id" ;[45,46] var[47,50] name[51,57] =[58,59] {[60,61] name[62,73] :[73,74] num[75,76] ,[76,77] name[78,80] :[80,81] num[82,83] }[84,85] ;[85,86] name[87,94] .[94,95] name[95,98] ([98,99] name[99,105] [[105,106] name[106,109] ][109,110] ,[110,111] name[112,118] [[118,119] name[119,124] ][124,125] )[125,126] ;[126,127] name[128,134] [[134,135] name[135,138] ][138,139] =[140,141] num[142,143] ;[143,144] name[145,152] .[152,153] name[153,156] ([156,157] name[157,163] ?.[163,165] [[165,166] name[166,169] ][169,170] ,[170,171] typeof[172,178] name[179,185] [[185,186] name[186,189] ][189,190] )[190,191] ;[191,192] delete[193,199] name[200,206] [[206,207] name[207,210] ][210,211] ;[211,212] name[213,220] .[220,221] name[221,224] ([224,225] name[225,231] [[231,232] name[232,235] ][235,236] )[236,237] ;[237,238] class[239,244] name[245,251] {[252,253] name[255,261] [[262,263] name[263,266] ][266,267] =[268,269] num[270,271] ;[271,272] name[274,278] ([278,279] )[279,280] {[281,282] return[285,291] name[292,298] [[298,299] name[299,302] ][302,303] ;[303,304] }[306,307] }[308,309] name[310,317] .[317,318] name[318,321] ([321,322] new[322,325] name[326,332] ([332,333] )[333,334] .[334,335] name[335,339] ([339,340] )[340,341] )[341,342] ;[342,343] function[344,352] name[353,357] ([357,358] )[358,359] {[360,361] return[363,369] name[370,376] [[376,377] name[377,382] ][382,383] ;[383,384] }[385,386] try[387,390] {[391,392] name[394,398] ([398,399] )[399,400] ;[400,401] }[402,403] catch[404,409] ([410,411] name[411,416] )[416,417] {[418,419] name[421,428] .[428,429] name[429,432] ([432,433] string[433,444|434,443]="dead zone" )[444,445] ;[445,446] }[447,448] const[449,454] name[455,460] =[461,462] string[463,476|464,475]="longKeyName" ;[476,477] name[478,485] .[485,486] name[486,489] ([489,490] name[490,494] ([494,495] )[495,496] )[496,497] ;[497,498] end=499
```

## parses: tree

```
Program[0,499] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,9] name="key"
      init: Literal[12,25] value="longKeyName" raw="\"longKeyName\""
  body[1]: VariableDeclaration[27,46] kind="const"
    declarations: VariableDeclarator[33,45]
      id: Identifier[33,38] name="short"
      init: Literal[41,45] value="id" raw="\"id\""
  body[2]: VariableDeclaration[47,86] kind="var"
    declarations: VariableDeclarator[51,85]
      id: Identifier[51,57] name="object"
      init: ObjectExpression[60,85]
        properties[0]: Property[62,76] kind="init"
          key: Identifier[62,73] name="longKeyName"
          value: Literal[75,76] value=1 raw="1"
        properties[1]: Property[78,83] kind="init"
          key: Identifier[78,80] name="id"
          value: Literal[82,83] value=2 raw="2"
  body[3]: ExpressionStatement[87,127]
    expression: CallExpression[87,126]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments[0]: MemberExpression[99,110] computed
        object: Identifier[99,105] name="object"
        property: Identifier[106,109] name="key"
      arguments[1]: MemberExpression[112,125] computed
        object: Identifier[112,118] name="object"
        property: Identifier[119,124] name="short"
  body[4]: ExpressionStatement[128,144]
    expression: AssignmentExpression[128,143] operator="="
      left: MemberExpression[128,139] computed
        object: Identifier[128,134] name="object"
        property: Identifier[135,138] name="key"
      right: Literal[142,143] value=3 raw="3"
  body[5]: ExpressionStatement[145,192]
    expression: CallExpression[145,191]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments[0]: ChainExpression[157,170]
        expression: MemberExpression[157,170] computed optional
          object: Identifier[157,163] name="object"
          property: Identifier[166,169] name="key"
      arguments[1]: UnaryExpression[172,190] prefix operator="typeof"
        argument: MemberExpression[179,190] computed
          object: Identifier[179,185] name="object"
          property: Identifier[186,189] name="key"
  body[6]: ExpressionStatement[193,212]
    expression: UnaryExpression[193,211] prefix operator="delete"
      argument: MemberExpression[200,211] computed
        object: Identifier[200,206] name="object"
        property: Identifier[207,210] name="key"
  body[7]: ExpressionStatement[213,238]
    expression: CallExpression[213,237]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments: MemberExpression[225,236] computed
        object: Identifier[225,231] name="object"
        property: Identifier[232,235] name="key"
  body[8]: ClassDeclaration[239,309]
    id: Identifier[245,251] name="Holder"
    body: ClassBody[252,309]
      body[0]: PropertyDefinition[255,272] computed static
        key: Identifier[263,266] name="key"
        value: Literal[270,271] value=4 raw="4"
      body[1]: MethodDefinition[274,307] kind="method"
        key: Identifier[274,278] name="read"
        value: FunctionExpression[278,307]
          body: BlockStatement[281,307]
            body: ReturnStatement[285,304]
              argument: MemberExpression[292,303] computed
                object: Identifier[292,298] name="Holder"
                property: Identifier[299,302] name="key"
  body[9]: ExpressionStatement[310,343]
    expression: CallExpression[310,342]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments: CallExpression[322,341]
        callee: MemberExpression[322,339]
          object: NewExpression[322,334]
            callee: Identifier[326,332] name="Holder"
          property: Identifier[335,339] name="read"
  body[10]: FunctionDeclaration[344,386]
    id: Identifier[353,357] name="late"
    body: BlockStatement[360,386]
      body: ReturnStatement[363,384]
        argument: MemberExpression[370,383] computed
          object: Identifier[370,376] name="object"
          property: Identifier[377,382] name="later"
  body[11]: TryStatement[387,448]
    block: BlockStatement[391,403]
      body: ExpressionStatement[394,401]
        expression: CallExpression[394,400]
          callee: Identifier[394,398] name="late"
    handler: CatchClause[404,448]
      param: Identifier[411,416] name="error"
      body: BlockStatement[418,448]
        body: ExpressionStatement[421,446]
          expression: CallExpression[421,445]
            callee: MemberExpression[421,432]
              object: Identifier[421,428] name="console"
              property: Identifier[429,432] name="log"
            arguments: Literal[433,444] value="dead zone" raw="\"dead zone\""
  body[12]: VariableDeclaration[449,477] kind="const"
    declarations: VariableDeclarator[455,476]
      id: Identifier[455,460] name="later"
      init: Literal[463,476] value="longKeyName" raw="\"longKeyName\""
  body[13]: ExpressionStatement[478,498]
    expression: CallExpression[478,497]
      callee: MemberExpression[478,489]
        object: Identifier[478,485] name="console"
        property: Identifier[486,489] name="log"
      arguments: CallExpression[490,496]
        callee: Identifier[490,494] name="late"
```

## prints {"mode":"beautify"}: code

```
const key = "longKeyName";
const short = "id";
var object = { longKeyName: 1, id: 2 };
console.log(object[key], object[short]);
object[key] = 3;
console.log(object?.[key], typeof object[key]);
delete object[key];
console.log(object[key]);
class Holder {
  static [key]=4;
  read() {
    return Holder[key];
  }
}
console.log((new Holder()).read());
function late() {
  return object[later];
}
try {
  late();
} catch (error) {
  console.log("dead zone");
}
const later = "longKeyName";
console.log(late());
```

## prints {"mode":"minify"}: code

```
const key="longKeyName";const short="id";var object={longKeyName:1,id:2};console.log(object[key],object[short]);object[key]=3;console.log(object?.[key],typeof object[key]);delete object[key];console.log(object[key]);class Holder{static[key]=4;read(){return Holder[key]}}console.log((new Holder).read());function late(){return object[later]}try{late()}catch(error){console.log("dead zone")}const later="longKeyName";console.log(late());
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
var object={longKeyName:1,id:2};console.log(object.longKeyName,object.id),object.longKeyName=3,console.log(object?.longKeyName,typeof object.longKeyName),delete object.longKeyName,console.log(object.longKeyName);class Holder{static longKeyName=4;read(){return Holder.longKeyName}}console.log((new Holder).read());function late(){return object[later]}try{late()}catch(error){console.log("dead zone")}let later="longKeyName";console.log(late());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const key="longKeyName",short="id";var object={longKeyName:1,id:2};console.log(object[key],object.id),object[key]=3,console.log(object?.[key],typeof object[key]),delete object[key],console.log(object[key]);class Holder{static[key]=4;read(){return Holder[key]}}console.log((new Holder).read());function late(){return object[later]}try{late()}catch(error){console.log("dead zone")}const later="longKeyName";console.log(late());
```

## prints {"mode":"copy"}: code

```
const key = "longKeyName";
const short = "id";
var object = { longKeyName: 1, id: 2 };
console.log(object[key], object[short]);
object[key] = 3;
console.log(object?.[key], typeof object[key]);
delete object[key];
console.log(object[key]);
class Holder {
	static [key] = 4;
	read() {
		return Holder[key];
	}
}
console.log(new Holder().read());
function late() {
	return object[later];
}
try {
	late();
} catch (error) {
	console.log("dead zone");
}
const later = "longKeyName";
console.log(late());

```

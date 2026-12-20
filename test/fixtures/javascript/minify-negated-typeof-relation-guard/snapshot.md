## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,28] )[28,29] {[30,31] name[33,38] .[38,39] name[39,43] =[44,45] [[46,47] ][47,48] ;[48,49] if[51,53] ([54,55] typeof[55,61] name[62,72] ==/!=/===/!==[73,76] string[77,88|78,87]="undefined" )[88,89] {[90,91] return[94,100] ;[100,101] }[103,104] name[106,112] .[112,113] name[113,117] ([117,118] new[118,121] name[122,132] ([132,133] name[133,138] .[138,139] name[139,143] )[143,144] )[144,145] ;[145,146] name[148,154] .[154,155] name[155,160] =[161,162] true[163,167] ;[167,168] }[169,170] function[171,179] name[180,192] ([192,193] name[193,198] ,[198,199] name[200,206] )[206,207] {[208,209] name[211,216] .[216,217] name[217,221] =[222,223] [[224,225] ][225,226] ;[226,227] if[229,231] ([232,233] typeof[233,239] name[240,250] ==/!=/===/!==[251,254] string[255,266|256,265]="undefined" )[266,267] {[268,269] return[272,278] ;[278,279] }[281,282] name[284,290] .[290,291] name[291,295] ([295,296] name[296,301] .[301,302] name[302,306] )[306,307] ;[307,308] name[310,316] .[316,317] name[317,322] =[323,324] false[325,330] ;[330,331] }[332,333] name[334,340] .[340,341] name[341,348] =[349,350] {[351,352] name[353,358] ,[358,359] name[360,372] }[373,374] ;[374,375] end=376
```

## parses: tree

```
Program[0,376] sourceType="module"
  body[0]: FunctionDeclaration[0,170]
    id: Identifier[9,14] name="setUp"
    params[0]: Identifier[15,20] name="types"
    params[1]: Identifier[22,28] name="brands"
    body: BlockStatement[30,170]
      body[0]: ExpressionStatement[33,49]
        expression: AssignmentExpression[33,48] operator="="
          left: MemberExpression[33,43]
            object: Identifier[33,38] name="types"
            property: Identifier[39,43] name="avc1"
          right: ArrayExpression[46,48]
      body[1]: IfStatement[51,104]
        test: BinaryExpression[55,88] operator="==="
          left: UnaryExpression[55,72] prefix operator="typeof"
            argument: Identifier[62,72] name="Uint8Array"
          right: Literal[77,88] value="undefined" raw="\"undefined\""
        consequent: BlockStatement[90,104]
          body: ReturnStatement[94,101]
      body[2]: ExpressionStatement[106,146]
        expression: CallExpression[106,145]
          callee: MemberExpression[106,117]
            object: Identifier[106,112] name="brands"
            property: Identifier[113,117] name="push"
          arguments: NewExpression[118,144]
            callee: Identifier[122,132] name="Uint8Array"
            arguments: MemberExpression[133,143]
              object: Identifier[133,138] name="types"
              property: Identifier[139,143] name="avc1"
      body[3]: ExpressionStatement[148,168]
        expression: AssignmentExpression[148,167] operator="="
          left: MemberExpression[148,160]
            object: Identifier[148,154] name="brands"
            property: Identifier[155,160] name="ready"
          right: Literal[163,167] value=true raw="true"
  body[1]: FunctionDeclaration[171,333]
    id: Identifier[180,192] name="setUpDefined"
    params[0]: Identifier[193,198] name="types"
    params[1]: Identifier[200,206] name="brands"
    body: BlockStatement[208,333]
      body[0]: ExpressionStatement[211,227]
        expression: AssignmentExpression[211,226] operator="="
          left: MemberExpression[211,221]
            object: Identifier[211,216] name="types"
            property: Identifier[217,221] name="avc1"
          right: ArrayExpression[224,226]
      body[1]: IfStatement[229,282]
        test: BinaryExpression[233,266] operator="!=="
          left: UnaryExpression[233,250] prefix operator="typeof"
            argument: Identifier[240,250] name="Uint8Array"
          right: Literal[255,266] value="undefined" raw="\"undefined\""
        consequent: BlockStatement[268,282]
          body: ReturnStatement[272,279]
      body[2]: ExpressionStatement[284,308]
        expression: CallExpression[284,307]
          callee: MemberExpression[284,295]
            object: Identifier[284,290] name="brands"
            property: Identifier[291,295] name="push"
          arguments: MemberExpression[296,306]
            object: Identifier[296,301] name="types"
            property: Identifier[302,306] name="avc1"
      body[3]: ExpressionStatement[310,331]
        expression: AssignmentExpression[310,330] operator="="
          left: MemberExpression[310,322]
            object: Identifier[310,316] name="brands"
            property: Identifier[317,322] name="ready"
          right: Literal[325,330] value=false raw="false"
  body[2]: ExpressionStatement[334,375]
    expression: AssignmentExpression[334,374] operator="="
      left: MemberExpression[334,348]
        object: Identifier[334,340] name="module"
        property: Identifier[341,348] name="exports"
      right: ObjectExpression[351,374]
        properties[0]: Property[353,358] shorthand kind="init"
          key: Identifier[353,358] name="setUp"
          value: Identifier[353,358] name="setUp"
        properties[1]: Property[360,372] shorthand kind="init"
          key: Identifier[360,372] name="setUpDefined"
          value: Identifier[360,372] name="setUpDefined"
```

## prints {"mode":"beautify"}: code

```
function setUp(types, brands) {
  types.avc1 = [];
  if (typeof Uint8Array === "undefined") {
    return;
  }
  brands.push(new Uint8Array(types.avc1));
  brands.ready = true;
}
function setUpDefined(types, brands) {
  types.avc1 = [];
  if (typeof Uint8Array !== "undefined") {
    return;
  }
  brands.push(types.avc1);
  brands.ready = false;
}
module.exports = { setUp: setUp, setUpDefined: setUpDefined };
```

## prints {"mode":"minify"}: code

```
function setUp(types,brands){types.avc1=[];if(typeof Uint8Array==="undefined"){return}brands.push(new Uint8Array(types.avc1));brands.ready=true}function setUpDefined(types,brands){types.avc1=[];if(typeof Uint8Array!=="undefined"){return}brands.push(types.avc1);brands.ready=false}module.exports={setUp:setUp,setUpDefined:setUpDefined};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function setUp(types,brands){types.avc1=[];if(typeof Uint8Array<"u")brands.push(new Uint8Array(types.avc1)),brands.ready=!0}function setUpDefined(types,brands){types.avc1=[];if(typeof Uint8Array>"u")brands.push(types.avc1),brands.ready=!1}module.exports={setUp:setUp,setUpDefined:setUpDefined};
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function setUp(types,brands){types.avc1=[];if(typeof Uint8Array<`u`)brands.push(new Uint8Array(types.avc1)),brands.ready=!0}function setUpDefined(types,brands){types.avc1=[];if(typeof Uint8Array>`u`)brands.push(types.avc1),brands.ready=!1}module.exports={setUp,setUpDefined};
```

## prints {"mode":"copy"}: code

```
function setUp(types, brands) {
	types.avc1 = [];
	if (typeof Uint8Array === "undefined") {
		return;
	}
	brands.push(new Uint8Array(types.avc1));
	brands.ready = true;
}
function setUpDefined(types, brands) {
	types.avc1 = [];
	if (typeof Uint8Array !== "undefined") {
		return;
	}
	brands.push(types.avc1);
	brands.ready = false;
}
module.exports = { setUp, setUpDefined };

```

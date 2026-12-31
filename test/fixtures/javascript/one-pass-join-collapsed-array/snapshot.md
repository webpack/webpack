## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] num[12,13] ,[13,14] num[15,16] ][16,17] ;[17,18] name[19,26] .[26,27] name[27,30] ([30,31] name[31,35] .[35,36] name[36,40] ([40,41] string[41,44|42,43]="-" )[44,45] )[45,46] ;[46,47] function[48,56] name[57,63] ([63,64] name[64,69] )[69,70] {[71,72] return[74,80] name[81,86] .[86,87] name[87,91] ([91,92] )[92,93] ;[93,94] }[95,96] name[97,104] .[104,105] name[105,108] ([108,109] name[109,115] ([115,116] [[116,117] ][117,118] )[118,119] )[119,120] ;[120,121] name[122,129] .[129,130] name[130,133] ([133,134] ([136,137] function[137,145] ([146,147] name[147,152] )[152,153] {[154,155] return[158,164] name[165,170] .[170,171] name[171,175] ([175,176] string[176,179|177,178]="+" )[179,180] +/-[181,182] typeof[183,189] name[190,195] ;[195,196] }[198,199] )[199,200] ([200,201] [[201,202] num[202,203] ,[203,204] num[205,206] ][206,207] )[207,208] )[209,210] ;[210,211] function[212,220] name[221,226] ([226,227] )[227,228] {[229,230] var[232,235] name[236,240] =[241,242] [[243,244] string[244,247|245,246]="a" ][247,248] ;[248,249] name[251,261] ([261,262] )[262,263] ;[263,264] return[266,272] name[273,277] .[277,278] name[278,282] ([282,283] )[283,284] ;[284,285] }[286,287] function[288,296] name[297,307] ([307,308] )[308,309] {[310,311] name[313,320] .[320,321] name[321,324] ([324,325] string[325,331|326,330]="side" )[331,332] ;[332,333] }[334,335] name[336,343] .[343,344] name[344,347] ([347,348] name[348,353] ([353,354] )[354,355] )[355,356] ;[356,357] end=358
```

## parses: tree

```
Program[0,358] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,8] name="list"
      init: ArrayExpression[11,17]
        elements[0]: Literal[12,13] value=1 raw="1"
        elements[1]: Literal[15,16] value=2 raw="2"
  body[1]: ExpressionStatement[19,47]
    expression: CallExpression[19,46]
      callee: MemberExpression[19,30]
        object: Identifier[19,26] name="console"
        property: Identifier[27,30] name="log"
      arguments: CallExpression[31,45]
        callee: MemberExpression[31,40]
          object: Identifier[31,35] name="list"
          property: Identifier[36,40] name="join"
        arguments: Literal[41,44] value="-" raw="\"-\""
  body[2]: FunctionDeclaration[48,96]
    id: Identifier[57,63] name="joined"
    params: Identifier[64,69] name="parts"
    body: BlockStatement[71,96]
      body: ReturnStatement[74,94]
        argument: CallExpression[81,93]
          callee: MemberExpression[81,91]
            object: Identifier[81,86] name="parts"
            property: Identifier[87,91] name="join"
  body[3]: ExpressionStatement[97,121]
    expression: CallExpression[97,120]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: CallExpression[109,119]
        callee: Identifier[109,115] name="joined"
        arguments: ArrayExpression[116,118]
  body[4]: ExpressionStatement[122,211]
    expression: CallExpression[122,210]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments: CallExpression[136,208]
        callee: FunctionExpression[137,199]
          params: Identifier[147,152] name="parts"
          body: BlockStatement[154,199]
            body: ReturnStatement[158,196]
              argument: BinaryExpression[165,195] operator="+"
                left: CallExpression[165,180]
                  callee: MemberExpression[165,175]
                    object: Identifier[165,170] name="parts"
                    property: Identifier[171,175] name="join"
                  arguments: Literal[176,179] value="+" raw="\"+\""
                right: UnaryExpression[183,195] prefix operator="typeof"
                  argument: Identifier[190,195] name="parts"
        arguments: ArrayExpression[201,207]
          elements[0]: Literal[202,203] value=3 raw="3"
          elements[1]: Literal[205,206] value=4 raw="4"
  body[5]: FunctionDeclaration[212,287]
    id: Identifier[221,226] name="later"
    body: BlockStatement[229,287]
      body[0]: VariableDeclaration[232,249] kind="var"
        declarations: VariableDeclarator[236,248]
          id: Identifier[236,240] name="kept"
          init: ArrayExpression[243,248]
            elements: Literal[244,247] value="a" raw="\"a\""
      body[1]: ExpressionStatement[251,264]
        expression: CallExpression[251,263]
          callee: Identifier[251,261] name="sideEffect"
      body[2]: ReturnStatement[266,285]
        argument: CallExpression[273,284]
          callee: MemberExpression[273,282]
            object: Identifier[273,277] name="kept"
            property: Identifier[278,282] name="join"
  body[6]: FunctionDeclaration[288,335]
    id: Identifier[297,307] name="sideEffect"
    body: BlockStatement[310,335]
      body: ExpressionStatement[313,333]
        expression: CallExpression[313,332]
          callee: MemberExpression[313,324]
            object: Identifier[313,320] name="console"
            property: Identifier[321,324] name="log"
          arguments: Literal[325,331] value="side" raw="\"side\""
  body[7]: ExpressionStatement[336,357]
    expression: CallExpression[336,356]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: CallExpression[348,355]
        callee: Identifier[348,353] name="later"
```

## prints {"mode":"beautify"}: code

```
var list = [1, 2];
console.log(list.join("-"));
function joined(parts) {
  return parts.join();
}
console.log(joined([]));
console.log(
  function (parts) {
    return parts.join("+") + typeof parts;
  }([3, 4])
);
function later() {
  var kept = ["a"];
  sideEffect();
  return kept.join();
}
function sideEffect() {
  console.log("side");
}
console.log(later());
```

## prints {"mode":"minify"}: code

```
var list=[1,2];console.log(list.join("-"));function joined(parts){return parts.join()}console.log(joined([]));console.log(function(parts){return parts.join("+")+typeof parts}([3,4]));function later(){var kept=["a"];sideEffect();return kept.join()}function sideEffect(){console.log("side")}console.log(later());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("1-2"),console.log(""),console.log(function(parts){return parts.join("+")+typeof parts}([3,4])),console.log((console.log("side"),"a"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var list=[1,2];function joined(parts){return parts.join()}function later(){return sideEffect(),"a"}function sideEffect(){console.log("side")}console.log(list.join("-")),console.log(joined([])),console.log(function(parts){return parts.join("+")+typeof parts}([3,4])),console.log(later());
```

## prints {"mode":"copy"}: code

```
var list = [1, 2];
console.log(list.join("-"));
function joined(parts) {
	return parts.join();
}
console.log(joined([]));
console.log(
	(function (parts) {
		return parts.join("+") + typeof parts;
	})([3, 4])
);
function later() {
	var kept = ["a"];
	sideEffect();
	return kept.join();
}
function sideEffect() {
	console.log("side");
}
console.log(later());

```

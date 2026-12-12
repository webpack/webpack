## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,49|32,48]="Made constructed" )[49,50] ;[50,51] }[52,53] var[54,57] name[58,62] =[63,64] ([65,66] )[66,67] =>[68,70] {[71,72] name[74,81] .[81,82] name[82,85] ([85,86] string[86,96|87,95]="pick ran" )[96,97] ;[97,98] return[100,106] name[107,111] ;[111,112] }[113,114] ;[114,115] function[116,124] name[125,130] ([130,131] )[131,132] {[133,134] new[136,139] ([140,141] function[141,149] ([150,151] name[151,156] )[156,157] {[158,159] return[162,168] name[169,174] ;[174,175] }[177,178] )[178,179] ([179,180] name[180,184] ([184,185] )[185,186] )[186,187] ;[187,188] name[190,197] .[197,198] name[198,201] ([201,202] string[202,209|203,208]="built" )[209,210] ;[210,211] }[212,213] function[214,222] name[223,227] ([227,228] )[228,229] {[230,231] var[233,236] name[237,241] =[242,243] new[244,247] ([248,249] function[249,257] ([258,259] name[259,264] )[264,265] {[266,267] return[270,276] name[277,282] ;[282,283] }[285,286] )[286,287] ([287,288] name[288,292] ([292,293] )[293,294] )[294,295] ;[295,296] name[298,305] .[305,306] name[306,309] ([309,310] typeof[310,316] name[317,321] ,[321,322] name[323,327] ==/!=/===/!==[328,331] name[332,336] )[336,337] ;[337,338] }[339,340] name[341,346] ([346,347] )[347,348] ;[348,349] name[350,354] ([354,355] )[355,356] ;[356,357] end=358
```

## parses: tree

```
Program[0,358] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,13] name="Made"
    body: BlockStatement[16,53]
      body: ExpressionStatement[19,51]
        expression: CallExpression[19,50]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,49] value="Made constructed" raw="\"Made constructed\""
  body[1]: VariableDeclaration[54,115] kind="var"
    declarations: VariableDeclarator[58,114]
      id: Identifier[58,62] name="pick"
      init: ArrowFunctionExpression[65,114]
        body: BlockStatement[71,114]
          body[0]: ExpressionStatement[74,98]
            expression: CallExpression[74,97]
              callee: MemberExpression[74,85]
                object: Identifier[74,81] name="console"
                property: Identifier[82,85] name="log"
              arguments: Literal[86,96] value="pick ran" raw="\"pick ran\""
          body[1]: ReturnStatement[100,112]
            argument: Identifier[107,111] name="Made"
  body[2]: FunctionDeclaration[116,213]
    id: Identifier[125,130] name="build"
    body: BlockStatement[133,213]
      body[0]: ExpressionStatement[136,188]
        expression: NewExpression[136,187]
          callee: FunctionExpression[141,178]
            params: Identifier[151,156] name="value"
            body: BlockStatement[158,178]
              body: ReturnStatement[162,175]
                argument: Identifier[169,174] name="value"
          arguments: CallExpression[180,186]
            callee: Identifier[180,184] name="pick"
      body[1]: ExpressionStatement[190,211]
        expression: CallExpression[190,210]
          callee: MemberExpression[190,201]
            object: Identifier[190,197] name="console"
            property: Identifier[198,201] name="log"
          arguments: Literal[202,209] value="built" raw="\"built\""
  body[3]: FunctionDeclaration[214,340]
    id: Identifier[223,227] name="keep"
    body: BlockStatement[230,340]
      body[0]: VariableDeclaration[233,296] kind="var"
        declarations: VariableDeclarator[237,295]
          id: Identifier[237,241] name="made"
          init: NewExpression[244,295]
            callee: FunctionExpression[249,286]
              params: Identifier[259,264] name="value"
              body: BlockStatement[266,286]
                body: ReturnStatement[270,283]
                  argument: Identifier[277,282] name="value"
            arguments: CallExpression[288,294]
              callee: Identifier[288,292] name="pick"
      body[1]: ExpressionStatement[298,338]
        expression: CallExpression[298,337]
          callee: MemberExpression[298,309]
            object: Identifier[298,305] name="console"
            property: Identifier[306,309] name="log"
          arguments[0]: UnaryExpression[310,321] prefix operator="typeof"
            argument: Identifier[317,321] name="made"
          arguments[1]: BinaryExpression[323,336] operator="==="
            left: Identifier[323,327] name="made"
            right: Identifier[332,336] name="Made"
  body[4]: ExpressionStatement[341,349]
    expression: CallExpression[341,348]
      callee: Identifier[341,346] name="build"
  body[5]: ExpressionStatement[350,357]
    expression: CallExpression[350,356]
      callee: Identifier[350,354] name="keep"
```

## prints {"mode":"beautify"}: code

```
function Made() {
  console.log("Made constructed");
}
var pick =
  () => {
    console.log("pick ran");
    return Made;
  };
function build() {
  new function(value) {
    return value;
  }(pick());
  console.log("built");
}
function keep() {
  var made =
    new function(value) {
      return value;
    }(pick());
  console.log(typeof made, made === Made);
}
build();
keep();
```

## prints {"mode":"minify"}: code

```
function Made(){console.log("Made constructed")}var pick=()=>{console.log("pick ran");return Made};function build(){new function(value){return value}(pick());console.log("built")}function keep(){var made=new function(value){return value}(pick());console.log(typeof made,made===Made)}build();keep();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function Made(){console.log("Made constructed")}var pick=()=>(console.log("pick ran"),Made);new function(value){return value}(pick()),console.log("built");var made=new function(value){return value}(pick());console.log(typeof made,made===Made);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function Made(){console.log("Made constructed")}var pick=()=>(console.log("pick ran"),Made);function build(){new function(value){return value}(pick()),console.log("built")}function keep(){var made=new function(value){return value}(pick());console.log(typeof made,made===Made)}build(),keep();
```

## prints {"mode":"copy"}: code

```
function Made() {
	console.log("Made constructed");
}
var pick = () => {
	console.log("pick ran");
	return Made;
};
function build() {
	new (function (value) {
		return value;
	})(pick());
	console.log("built");
}
function keep() {
	var made = new (function (value) {
		return value;
	})(pick());
	console.log(typeof made, made === Made);
}
build();
keep();

```

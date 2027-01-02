## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,27] )[27,28] {[29,30] var[32,35] name[36,41] ;[41,42] name[44,49] =[50,51] typeof[52,58] name[59,67] ==/!=/===/!==[68,71] string[72,82|73,81]="function" ?[83,84] name[85,93] ([93,94] )[94,95] :[96,97] name[98,106] ;[106,107] return[109,115] string[116,124|117,123]="stirng" ==/!=/===/!==[125,127] typeof[128,134] name[135,140] &&[141,143] name[144,151] .[151,152] name[152,155] ([155,156] string[156,168|157,167]="unexpected" )[168,169] ;[169,170] }[171,172] function[173,181] name[182,190] ([190,191] )[191,192] {[193,194] try[196,199] {[200,201] typeof[204,210] name[211,216] ;[216,217] name[220,223] name[224,229] =[230,231] num[232,233] ;[233,234] return[237,243] name[244,249] ;[249,250] }[252,253] catch[254,259] ([260,261] name[261,266] )[266,267] {[268,269] return[272,278] name[279,284] .[284,285] name[285,289] ;[289,290] }[292,293] }[294,295] function[296,304] name[305,312] ([312,313] )[313,314] {[315,316] typeof[318,324] name[325,345] ;[345,346] return[348,354] typeof[355,361] name[362,382] ,[382,383] string[384,394|385,393]="no throw" ;[394,395] }[396,397] name[398,405] .[405,406] name[406,409] ([409,410] name[412,421] ([421,422] ([422,423] )[423,424] =>[425,427] {[428,429] name[432,439] .[439,440] name[440,443] ([443,444] string[444,452|445,451]="called" )[452,453] ;[453,454] return[457,463] string[464,472|465,471]="string" ;[472,473] }[475,476] )[476,477] ,[477,478] name[480,489] ([489,490] num[490,491] )[491,492] ,[492,493] name[495,503] ([503,504] )[504,505] ,[505,506] name[508,515] ([515,516] )[516,517] )[518,519] ;[519,520] end=521
```

## parses: tree

```
Program[0,521] sourceType="module"
  body[0]: FunctionDeclaration[0,172]
    id: Identifier[9,18] name="collapsed"
    params: Identifier[19,27] name="callback"
    body: BlockStatement[29,172]
      body[0]: VariableDeclaration[32,42] kind="var"
        declarations: VariableDeclarator[36,41]
          id: Identifier[36,41] name="value"
      body[1]: ExpressionStatement[44,107]
        expression: AssignmentExpression[44,106] operator="="
          left: Identifier[44,49] name="value"
          right: ConditionalExpression[52,106]
            test: BinaryExpression[52,82] operator="==="
              left: UnaryExpression[52,67] prefix operator="typeof"
                argument: Identifier[59,67] name="callback"
              right: Literal[72,82] value="function" raw="\"function\""
            consequent: CallExpression[85,95]
              callee: Identifier[85,93] name="callback"
            alternate: Identifier[98,106] name="callback"
      body[2]: ReturnStatement[109,170]
        argument: LogicalExpression[116,169] operator="&&"
          left: BinaryExpression[116,140] operator="=="
            left: Literal[116,124] value="stirng" raw="\"stirng\""
            right: UnaryExpression[128,140] prefix operator="typeof"
              argument: Identifier[135,140] name="value"
          right: CallExpression[144,169]
            callee: MemberExpression[144,155]
              object: Identifier[144,151] name="console"
              property: Identifier[152,155] name="log"
            arguments: Literal[156,168] value="unexpected" raw="\"unexpected\""
  body[1]: FunctionDeclaration[173,295]
    id: Identifier[182,190] name="deadZone"
    body: BlockStatement[193,295]
      body: TryStatement[196,293]
        block: BlockStatement[200,253]
          body[0]: ExpressionStatement[204,217]
            expression: UnaryExpression[204,216] prefix operator="typeof"
              argument: Identifier[211,216] name="later"
          body[1]: VariableDeclaration[220,234] kind="let"
            declarations: VariableDeclarator[224,233]
              id: Identifier[224,229] name="later"
              init: Literal[232,233] value=1 raw="1"
          body[2]: ReturnStatement[237,250]
            argument: Identifier[244,249] name="later"
        handler: CatchClause[254,293]
          param: Identifier[261,266] name="error"
          body: BlockStatement[268,293]
            body: ReturnStatement[272,290]
              argument: MemberExpression[279,289]
                object: Identifier[279,284] name="error"
                property: Identifier[285,289] name="name"
  body[2]: FunctionDeclaration[296,397]
    id: Identifier[305,312] name="missing"
    body: BlockStatement[315,397]
      body[0]: ExpressionStatement[318,346]
        expression: UnaryExpression[318,345] prefix operator="typeof"
          argument: Identifier[325,345] name="undeclaredGlobalName"
      body[1]: ReturnStatement[348,395]
        argument: SequenceExpression[355,394]
          expressions[0]: UnaryExpression[355,382] prefix operator="typeof"
            argument: Identifier[362,382] name="undeclaredGlobalName"
          expressions[1]: Literal[384,394] value="no throw" raw="\"no throw\""
  body[3]: ExpressionStatement[398,520]
    expression: CallExpression[398,519]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments[0]: CallExpression[412,477]
        callee: Identifier[412,421] name="collapsed"
        arguments: ArrowFunctionExpression[422,476]
          body: BlockStatement[428,476]
            body[0]: ExpressionStatement[432,454]
              expression: CallExpression[432,453]
                callee: MemberExpression[432,443]
                  object: Identifier[432,439] name="console"
                  property: Identifier[440,443] name="log"
                arguments: Literal[444,452] value="called" raw="\"called\""
            body[1]: ReturnStatement[457,473]
              argument: Literal[464,472] value="string" raw="\"string\""
      arguments[1]: CallExpression[480,492]
        callee: Identifier[480,489] name="collapsed"
        arguments: Literal[490,491] value=5 raw="5"
      arguments[2]: CallExpression[495,505]
        callee: Identifier[495,503] name="deadZone"
      arguments[3]: CallExpression[508,517]
        callee: Identifier[508,515] name="missing"
```

## prints {"mode":"beautify"}: code

```
function collapsed(callback) {
  var value;
  value = typeof callback === "function" ? callback() : callback;
  return "stirng" == typeof value && console.log("unexpected");
}
function deadZone() {
  try {
    typeof later;
    let later = 1;
    return later;
  } catch (error) {
    return error.name;
  }
}
function missing() {
  typeof undeclaredGlobalName;
  return typeof undeclaredGlobalName, "no throw";
}
console.log(
  collapsed(() => {
    console.log("called");
    return "string";
  }),
  collapsed(5),
  deadZone(),
  missing()
);
```

## prints {"mode":"minify"}: code

```
function collapsed(callback){var value;value=typeof callback==="function"?callback():callback;return"stirng"==typeof value&&console.log("unexpected")}function deadZone(){try{typeof later;let later=1;return later}catch(error){return error.name}}function missing(){typeof undeclaredGlobalName;return typeof undeclaredGlobalName,"no throw"}console.log(collapsed(()=>{console.log("called");return"string"}),collapsed(5),deadZone(),missing());
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
function collapsed(callback){return"function"==typeof callback&&callback(),!1}function deadZone(){try{later;let later=1;return 1}catch(error){return error.name}}function missing(){return"no throw"}console.log(collapsed(()=>(console.log("called"),"string")),collapsed(5),deadZone(),missing());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
function collapsed(callback){return typeof callback=="function"?callback():callback,!1}function deadZone(){try{later;let later=1;return 1}catch(error){return error.name}}function missing(){return typeof undeclaredGlobalName,typeof undeclaredGlobalName,"no throw"}console.log(collapsed(()=>(console.log("called"),"string")),collapsed(5),deadZone(),missing());
```

## prints {"mode":"copy"}: code

```
function collapsed(callback) {
	var value;
	value = typeof callback === "function" ? callback() : callback;
	return "stirng" == typeof value && console.log("unexpected");
}
function deadZone() {
	try {
		typeof later;
		let later = 1;
		return later;
	} catch (error) {
		return error.name;
	}
}
function missing() {
	typeof undeclaredGlobalName;
	return typeof undeclaredGlobalName, "no throw";
}
console.log(
	collapsed(() => {
		console.log("called");
		return "string";
	}),
	collapsed(5),
	deadZone(),
	missing()
);

```

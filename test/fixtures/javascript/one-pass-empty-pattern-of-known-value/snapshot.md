## tokenizes: tokens

```
comment[0,73|2,73|0,2]// var[74,77] {[78,79] }[79,80] =[81,82] name[83,87] ;[87,88] name[89,92] {[93,94] }[94,95] =[96,97] string[98,104|99,103]="text" ,[104,105] [[107,108] ][108,109] =[110,111] [[112,113] ][113,114] ;[114,115] const[116,121] {[122,123] }[123,124] =[125,126] num[127,128] ,[128,129] name[131,135] =[136,137] name[138,144] .[144,145] name[145,149] ([149,150] {[150,151] name[152,153] :[153,154] num[155,156] }[157,158] )[158,159] ;[159,160] name[161,168] .[168,169] name[169,172] ([172,173] name[173,177] )[177,178] ;[178,179] try[180,183] {[184,185] var[187,190] {[191,192] }[192,193] =[194,195] null[196,200] ;[200,201] }[202,203] catch[204,209] ([210,211] name[211,212] )[212,213] {[214,215] name[217,224] .[224,225] name[225,228] ([228,229] string[229,242|230,241]="null throws" )[242,243] ;[243,244] }[245,246] try[247,250] {[251,252] name[254,257] {[258,259] }[259,260] =[261,262] name[263,272] ;[272,273] }[274,275] catch[276,281] ([282,283] name[283,284] )[284,285] {[286,287] name[289,296] .[296,297] name[297,300] ([300,301] string[301,319|302,318]="undefined throws" )[319,320] ;[320,321] }[322,323] function[324,332] name[333,341] ([341,342] )[342,343] {[344,345] var[347,350] name[351,355] ;[355,356] try[358,361] {[362,363] var[366,369] {[370,371] }[371,372] =[373,374] name[375,379] ;[379,380] }[382,383] catch[384,389] ([390,391] name[391,392] )[392,393] {[394,395] name[398,405] .[405,406] name[406,409] ([409,410] string[410,427|411,426]="shadowed throws" )[427,428] ;[428,429] }[431,432] }[433,434] name[435,443] ([443,444] )[444,445] ;[445,446] end=447
```

## parses: tree

```
Program[0,447] sourceType="module"
  body[0]: VariableDeclaration[74,88] kind="var"
    declarations: VariableDeclarator[78,87]
      id: ObjectPattern[78,80]
      init: Identifier[83,87] name="Math"
  body[1]: VariableDeclaration[89,115] kind="let"
    declarations[0]: VariableDeclarator[93,104]
      id: ObjectPattern[93,95]
      init: Literal[98,104] value="text" raw="\"text\""
    declarations[1]: VariableDeclarator[107,114]
      id: ArrayPattern[107,109]
      init: ArrayExpression[112,114]
  body[2]: VariableDeclaration[116,160] kind="const"
    declarations[0]: VariableDeclarator[122,128]
      id: ObjectPattern[122,124]
      init: Literal[127,128] value=1 raw="1"
    declarations[1]: VariableDeclarator[131,159]
      id: Identifier[131,135] name="kept"
      init: CallExpression[138,159]
        callee: MemberExpression[138,149]
          object: Identifier[138,144] name="Object"
          property: Identifier[145,149] name="keys"
        arguments: ObjectExpression[150,158]
          properties: Property[152,156] kind="init"
            key: Identifier[152,153] name="a"
            value: Literal[155,156] value=1 raw="1"
  body[3]: ExpressionStatement[161,179]
    expression: CallExpression[161,178]
      callee: MemberExpression[161,172]
        object: Identifier[161,168] name="console"
        property: Identifier[169,172] name="log"
      arguments: Identifier[173,177] name="kept"
  body[4]: TryStatement[180,246]
    block: BlockStatement[184,203]
      body: VariableDeclaration[187,201] kind="var"
        declarations: VariableDeclarator[191,200]
          id: ObjectPattern[191,193]
          init: Literal[196,200] raw="null"
    handler: CatchClause[204,246]
      param: Identifier[211,212] name="e"
      body: BlockStatement[214,246]
        body: ExpressionStatement[217,244]
          expression: CallExpression[217,243]
            callee: MemberExpression[217,228]
              object: Identifier[217,224] name="console"
              property: Identifier[225,228] name="log"
            arguments: Literal[229,242] value="null throws" raw="\"null throws\""
  body[5]: TryStatement[247,323]
    block: BlockStatement[251,275]
      body: VariableDeclaration[254,273] kind="let"
        declarations: VariableDeclarator[258,272]
          id: ObjectPattern[258,260]
          init: Identifier[263,272] name="undefined"
    handler: CatchClause[276,323]
      param: Identifier[283,284] name="e"
      body: BlockStatement[286,323]
        body: ExpressionStatement[289,321]
          expression: CallExpression[289,320]
            callee: MemberExpression[289,300]
              object: Identifier[289,296] name="console"
              property: Identifier[297,300] name="log"
            arguments: Literal[301,319] value="undefined throws" raw="\"undefined throws\""
  body[6]: FunctionDeclaration[324,434]
    id: Identifier[333,341] name="shadowed"
    body: BlockStatement[344,434]
      body[0]: VariableDeclaration[347,356] kind="var"
        declarations: VariableDeclarator[351,355]
          id: Identifier[351,355] name="Math"
      body[1]: TryStatement[358,432]
        block: BlockStatement[362,383]
          body: VariableDeclaration[366,380] kind="var"
            declarations: VariableDeclarator[370,379]
              id: ObjectPattern[370,372]
              init: Identifier[375,379] name="Math"
        handler: CatchClause[384,432]
          param: Identifier[391,392] name="e"
          body: BlockStatement[394,432]
            body: ExpressionStatement[398,429]
              expression: CallExpression[398,428]
                callee: MemberExpression[398,409]
                  object: Identifier[398,405] name="console"
                  property: Identifier[406,409] name="log"
                arguments: Literal[410,427] value="shadowed throws" raw="\"shadowed throws\""
  body[7]: ExpressionStatement[435,446]
    expression: CallExpression[435,445]
      callee: Identifier[435,443] name="shadowed"
```

## prints {"mode":"beautify"}: code

```
var {} = Math;
let {} = "text", [] = [];
const {} = 1, kept = Object.keys({ a: 1 });
console.log(kept);
try {
  var {} = null;
} catch (e) {
  console.log("null throws");
}
try {
  let {} = undefined;
} catch (e) {
  console.log("undefined throws");
}
function shadowed() {
  var Math;
  try {
    var {} = Math;
  } catch (e) {
    console.log("shadowed throws");
  }
}
shadowed();
```

## prints {"mode":"minify"}: code

```
var{}=Math;let{}="text",[]=[];const{}=1,kept=Object.keys({a:1});console.log(kept);try{var{}=null}catch(e){console.log("null throws")}try{let{}=undefined}catch(e){console.log("undefined throws")}function shadowed(){var Math;try{var{}=Math}catch(e){console.log("shadowed throws")}}shadowed();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let[]=[];console.log(["a"]);try{var{}=null}catch(e){console.log("null throws")}try{let{}=void 0}catch(e){console.log("undefined throws")}(function(){try{var{}=void 0}catch(e){console.log("shadowed throws")}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let[]=[];const kept=["a"];console.log(kept);try{var{}=null}catch(e){console.log("null throws")}try{let{}=void 0}catch(e){console.log("undefined throws")}function shadowed(){try{var{}=void 0}catch(e){console.log("shadowed throws")}}shadowed();
```

## prints {"mode":"copy"}: code

```
// An empty object pattern taking apart a known global or a literal goes.
var {} = Math;
let {} = "text",
	[] = [];
const {} = 1,
	kept = Object.keys({ a: 1 });
console.log(kept);
try {
	var {} = null;
} catch (e) {
	console.log("null throws");
}
try {
	let {} = undefined;
} catch (e) {
	console.log("undefined throws");
}
function shadowed() {
	var Math;
	try {
		var {} = Math;
	} catch (e) {
		console.log("shadowed throws");
	}
}
shadowed();

```

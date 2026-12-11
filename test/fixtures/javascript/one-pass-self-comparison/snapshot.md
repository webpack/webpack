## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] }[15,16] var[17,20] name[21,27] =[28,29] {[30,31] }[31,32] ;[32,33] var[34,37] name[38,42] =[43,44] [[45,46] ][46,47] ;[47,48] name[49,56] .[56,57] name[57,60] ([60,61] name[61,63] ==/!=/===/!==[64,66] name[67,69] ,[69,70] name[71,77] ==/!=/===/!==[78,81] name[82,88] ,[88,89] name[90,94] ==/!=/===/!==[95,97] name[98,102] ,[102,103] name[104,106] ==/!=/===/!==[107,110] name[111,113] )[113,114] ;[114,115] var[116,119] name[120,124] =[125,126] {[127,128] }[128,129] ;[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,147] ==/!=/===/!==[148,151] name[152,156] ,[156,157] name[158,162] )[162,163] ;[163,164] var[165,168] name[169,174] =[175,176] {[177,178] }[178,179] ;[179,180] function[181,189] name[190,198] ([198,199] )[199,200] {[201,202] name[204,209] =[210,211] name[212,215] ;[215,216] }[217,218] name[219,227] ([227,228] )[228,229] ;[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,248] ==/!=/===/!==[249,252] name[253,258] )[258,259] ;[259,260] try[261,264] {[265,266] name[268,275] .[275,276] name[276,279] ([279,280] name[280,285] ==/!=/===/!==[286,289] name[290,295] )[295,296] ;[296,297] }[298,299] catch[300,305] ([306,307] name[307,308] )[308,309] {[310,311] name[313,320] .[320,321] name[321,324] ([324,325] string[325,336|326,335]="dead zone" )[336,337] ;[337,338] }[339,340] name[341,344] name[345,350] =[351,352] {[353,354] }[354,355] ;[355,356] end=357
```

## parses: tree

```
Program[0,357] sourceType="module"
  body[0]: FunctionDeclaration[0,16]
    id: Identifier[9,11] name="fn"
    body: BlockStatement[14,16]
  body[1]: VariableDeclaration[17,33] kind="var"
    declarations: VariableDeclarator[21,32]
      id: Identifier[21,27] name="object"
      init: ObjectExpression[30,32]
  body[2]: VariableDeclaration[34,48] kind="var"
    declarations: VariableDeclarator[38,47]
      id: Identifier[38,42] name="list"
      init: ArrayExpression[45,47]
  body[3]: ExpressionStatement[49,115]
    expression: CallExpression[49,114]
      callee: MemberExpression[49,60]
        object: Identifier[49,56] name="console"
        property: Identifier[57,60] name="log"
      arguments[0]: BinaryExpression[61,69] operator="!="
        left: Identifier[61,63] name="fn"
        right: Identifier[67,69] name="fn"
      arguments[1]: BinaryExpression[71,88] operator="==="
        left: Identifier[71,77] name="object"
        right: Identifier[82,88] name="object"
      arguments[2]: BinaryExpression[90,102] operator="=="
        left: Identifier[90,94] name="list"
        right: Identifier[98,102] name="list"
      arguments[3]: BinaryExpression[104,113] operator="!=="
        left: Identifier[104,106] name="fn"
        right: Identifier[111,113] name="fn"
  body[4]: VariableDeclaration[116,130] kind="var"
    declarations: VariableDeclarator[120,129]
      id: Identifier[120,124] name="kept"
      init: ObjectExpression[127,129]
  body[5]: ExpressionStatement[131,164]
    expression: CallExpression[131,163]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments[0]: BinaryExpression[143,156] operator="==="
        left: Identifier[143,147] name="kept"
        right: Identifier[152,156] name="kept"
      arguments[1]: Identifier[158,162] name="kept"
  body[6]: VariableDeclaration[165,180] kind="var"
    declarations: VariableDeclarator[169,179]
      id: Identifier[169,174] name="later"
      init: ObjectExpression[177,179]
  body[7]: FunctionDeclaration[181,218]
    id: Identifier[190,198] name="setLater"
    body: BlockStatement[201,218]
      body: ExpressionStatement[204,216]
        expression: AssignmentExpression[204,215] operator="="
          left: Identifier[204,209] name="later"
          right: Identifier[212,215] name="NaN"
  body[8]: ExpressionStatement[219,230]
    expression: CallExpression[219,229]
      callee: Identifier[219,227] name="setLater"
  body[9]: ExpressionStatement[231,260]
    expression: CallExpression[231,259]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments: BinaryExpression[243,258] operator="==="
        left: Identifier[243,248] name="later"
        right: Identifier[253,258] name="later"
  body[10]: TryStatement[261,340]
    block: BlockStatement[265,299]
      body: ExpressionStatement[268,297]
        expression: CallExpression[268,296]
          callee: MemberExpression[268,279]
            object: Identifier[268,275] name="console"
            property: Identifier[276,279] name="log"
          arguments: BinaryExpression[280,295] operator="==="
            left: Identifier[280,285] name="early"
            right: Identifier[290,295] name="early"
    handler: CatchClause[300,340]
      param: Identifier[307,308] name="e"
      body: BlockStatement[310,340]
        body: ExpressionStatement[313,338]
          expression: CallExpression[313,337]
            callee: MemberExpression[313,324]
              object: Identifier[313,320] name="console"
              property: Identifier[321,324] name="log"
            arguments: Literal[325,336] value="dead zone" raw="\"dead zone\""
  body[11]: VariableDeclaration[341,356] kind="let"
    declarations: VariableDeclarator[345,355]
      id: Identifier[345,350] name="early"
      init: ObjectExpression[353,355]
```

## prints {"mode":"beautify"}: code

```
function fn() {}
var object = {};
var list = [];
console.log(fn != fn, object === object, list == list, fn !== fn);
var kept = {};
console.log(kept === kept, kept);
var later = {};
function setLater() {
  later = NaN;
}
setLater();
console.log(later === later);
try {
  console.log(early === early);
} catch (e) {
  console.log("dead zone");
}
let early = {};
```

## prints {"mode":"minify"}: code

```
function fn(){}var object={};var list=[];console.log(fn!=fn,object===object,list==list,fn!==fn);var kept={};console.log(kept===kept,kept);var later={};function setLater(){later=NaN}setLater();console.log(later===later);try{console.log(early===early)}catch(e){console.log("dead zone")}let early={};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(!1,!0,!0,!1);var kept={};console.log(!0,kept);var later={};later=NaN,console.log(later===later);try{console.log(early===early)}catch(e){console.log("dead zone")}let early={};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function fn(){}var object={},list=[];console.log(fn!=fn,object===object,list==list,fn!==fn);var kept={};console.log(kept===kept,kept);var later={};function setLater(){later=NaN}setLater(),console.log(later===later);try{console.log(early===early)}catch(e){console.log("dead zone")}let early={};
```

## prints {"mode":"copy"}: code

```
function fn() {}
var object = {};
var list = [];
console.log(fn != fn, object === object, list == list, fn !== fn);
var kept = {};
console.log(kept === kept, kept);
var later = {};
function setLater() {
	later = NaN;
}
setLater();
console.log(later === later);
try {
	console.log(early === early);
} catch (e) {
	console.log("dead zone");
}
let early = {};

```

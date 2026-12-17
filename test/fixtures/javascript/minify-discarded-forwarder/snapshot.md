## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] string[14,21|15,20]="value" ][21,22] ;[22,23] function[24,32] name[33,38] ([38,39] name[39,44] )[44,45] {[46,47] return[49,55] name[56,62] .[62,63] name[63,70] ([70,71] name[71,76] )[76,77] ;[77,78] }[79,80] function[81,89] name[90,96] ([96,97] name[97,102] )[102,103] {[104,105] return[107,113] name[114,119] ([119,120] name[120,125] )[125,126] ;[126,127] }[128,129] function[130,138] name[139,145] ([145,146] name[146,151] )[151,152] {[153,154] return[156,162] name[163,168] ([168,169] name[169,174] )[174,175] ;[175,176] }[177,178] function[179,187] name[188,192] ([192,193] name[193,198] )[198,199] {[200,201] return[203,209] name[210,216] [[216,217] name[217,222] ][222,223] ;[223,224] }[225,226] function[227,235] name[236,242] ([242,243] name[243,248] )[248,249] {[250,251] return[253,259] name[260,264] ([264,265] name[265,271] ([271,272] name[272,277] )[277,278] )[278,279] ;[279,280] }[281,282] name[283,290] .[290,291] name[291,294] ([294,295] name[295,301] ([301,302] string[302,309|303,308]="value" )[309,310] )[310,311] ;[311,312] function[314,322] name[323,330] ([330,331] name[331,336] )[336,337] {[338,339] return[341,347] name[348,354] .[354,355] name[355,363] ([363,364] name[364,369] )[369,370] ;[370,371] }[372,373] function[374,382] name[383,387] ([387,388] name[388,393] )[393,394] {[395,396] return[398,404] name[405,412] ([412,413] name[413,418] )[418,419] ;[419,420] }[421,422] name[423,430] .[430,431] name[431,434] ([434,435] name[435,439] ([439,440] string[440,449|441,448]="missing" )[449,450] )[450,451] ;[451,452] end=453
```

## parses: tree

```
Program[0,453] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,22]
        elements: Literal[14,21] value="value" raw="\"value\""
  body[1]: FunctionDeclaration[24,80]
    id: Identifier[33,38] name="index"
    params: Identifier[39,44] name="value"
    body: BlockStatement[46,80]
      body: ReturnStatement[49,78]
        argument: CallExpression[56,77]
          callee: MemberExpression[56,70]
            object: Identifier[56,62] name="values"
            property: Identifier[63,70] name="indexOf"
          arguments: Identifier[71,76] name="value"
  body[2]: FunctionDeclaration[81,129]
    id: Identifier[90,96] name="unused"
    params: Identifier[97,102] name="value"
    body: BlockStatement[104,129]
      body: ReturnStatement[107,127]
        argument: CallExpression[114,126]
          callee: Identifier[114,119] name="index"
          arguments: Identifier[120,125] name="value"
  body[3]: FunctionDeclaration[130,178]
    id: Identifier[139,145] name="search"
    params: Identifier[146,151] name="value"
    body: BlockStatement[153,178]
      body: ReturnStatement[156,176]
        argument: CallExpression[163,175]
          callee: Identifier[163,168] name="index"
          arguments: Identifier[169,174] name="value"
  body[4]: FunctionDeclaration[179,226]
    id: Identifier[188,192] name="read"
    params: Identifier[193,198] name="index"
    body: BlockStatement[200,226]
      body: ReturnStatement[203,224]
        argument: MemberExpression[210,223] computed
          object: Identifier[210,216] name="values"
          property: Identifier[217,222] name="index"
  body[5]: FunctionDeclaration[227,282]
    id: Identifier[236,242] name="lookup"
    params: Identifier[243,248] name="value"
    body: BlockStatement[250,282]
      body: ReturnStatement[253,280]
        argument: CallExpression[260,279]
          callee: Identifier[260,264] name="read"
          arguments: CallExpression[265,278]
            callee: Identifier[265,271] name="search"
            arguments: Identifier[272,277] name="value"
  body[6]: ExpressionStatement[283,312]
    expression: CallExpression[283,311]
      callee: MemberExpression[283,294]
        object: Identifier[283,290] name="console"
        property: Identifier[291,294] name="log"
      arguments: CallExpression[295,310]
        callee: Identifier[295,301] name="lookup"
        arguments: Literal[302,309] value="value" raw="\"value\""
  body[7]: FunctionDeclaration[314,373]
    id: Identifier[323,330] name="visible"
    params: Identifier[331,336] name="value"
    body: BlockStatement[338,373]
      body: ReturnStatement[341,371]
        argument: CallExpression[348,370]
          callee: MemberExpression[348,363]
            object: Identifier[348,354] name="values"
            property: Identifier[355,363] name="includes"
          arguments: Identifier[364,369] name="value"
  body[8]: FunctionDeclaration[374,422]
    id: Identifier[383,387] name="kept"
    params: Identifier[388,393] name="value"
    body: BlockStatement[395,422]
      body: ReturnStatement[398,420]
        argument: CallExpression[405,419]
          callee: Identifier[405,412] name="visible"
          arguments: Identifier[413,418] name="value"
  body[9]: ExpressionStatement[423,452]
    expression: CallExpression[423,451]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments: CallExpression[435,450]
        callee: Identifier[435,439] name="kept"
        arguments: Literal[440,449] value="missing" raw="\"missing\""
```

## prints {"mode":"beautify"}: code

```
var values = ["value"];
function index(value) {
  return values.indexOf(value);
}
function unused(value) {
  return index(value);
}
function search(value) {
  return index(value);
}
function read(index) {
  return values[index];
}
function lookup(value) {
  return read(search(value));
}
console.log(lookup("value"));

function visible(value) {
  return values.includes(value);
}
function kept(value) {
  return visible(value);
}
console.log(kept("missing"));
```

## prints {"mode":"minify"}: code

```
var values=["value"];function index(value){return values.indexOf(value)}function unused(value){return index(value)}function search(value){return index(value)}function read(index){return values[index]}function lookup(value){return read(search(value))}console.log(lookup("value"));function visible(value){return values.includes(value)}function kept(value){return visible(value)}console.log(kept("missing"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var values=["value"];function index(value){return values.indexOf(value)}function unused(value){return index(value)}function search(value){return index(value)}function read(index){return values[index]}function lookup(value){return read(search(value))}console.log(lookup("value"));function visible(value){return values.includes(value)}function kept(value){return visible(value)}console.log(kept("missing"));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var values=["value"];function index(e){return values.indexOf(e)}function unused(e){return index(e)}function search(e){return index(e)}function read(e){return values[e]}function lookup(e){return read(search(e))}console.log(lookup("value"));function visible(e){return values.includes(e)}function kept(e){return visible(e)}console.log(kept("missing"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var values=["value"];console.log(values[values.indexOf("value")]),console.log(values.includes("missing"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=["value"];console.log(e[e.indexOf("value")]),console.log(e.includes("missing"));
```

## prints {"mode":"copy"}: code

```
var values = ["value"];
function index(value) {
	return values.indexOf(value);
}
function unused(value) {
	return index(value);
}
function search(value) {
	return index(value);
}
function read(index) {
	return values[index];
}
function lookup(value) {
	return read(search(value));
}
console.log(lookup("value"));

function visible(value) {
	return values.includes(value);
}
function kept(value) {
	return visible(value);
}
console.log(kept("missing"));

```

## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] return[26,32] !/~[33,34] ([34,35] typeof[35,41] name[42,47] </>/<=/>=[48,49] string[50,53|51,52]="u" )[53,54] ;[54,55] }[56,57] function[58,66] name[67,72] ([72,73] name[73,78] )[78,79] {[80,81] return[83,89] !/~[90,91] ([91,92] typeof[92,98] name[99,104] </>/<=/>=[105,106] string[107,110|108,109]="u" )[110,111] ;[111,112] }[113,114] function[115,123] name[124,131] ([131,132] name[132,137] )[137,138] {[139,140] return[142,148] !/~[149,150] ([150,151] typeof[151,157] name[158,163] ==/!=/===/!==[164,166] string[167,178|168,177]="undefined" )[178,179] ;[179,180] }[181,182] function[183,191] name[192,198] ([198,199] name[199,204] )[204,205] {[206,207] if[209,211] ([212,213] !/~[213,214] ([214,215] typeof[215,221] name[222,227] .[227,228] name[228,231] </>/<=/>=[232,233] string[234,237|235,236]="u" )[237,238] )[238,239] return[240,246] string[247,256|248,255]="missing" ;[256,257] return[259,265] string[266,271|267,270]="set" ;[271,272] }[273,274] function[275,283] name[284,294] ([294,295] )[295,296] {[297,298] return[300,306] !/~[307,308] ([308,309] typeof[309,315] name[316,335] </>/<=/>=[336,337] string[338,341|339,340]="u" )[341,342] ;[342,343] }[344,345] name[346,353] .[353,354] name[354,357] ([357,358] name[360,366] ([366,367] )[367,368] ,[368,369] name[371,377] ([377,378] num[378,379] )[379,380] ,[380,381] name[383,388] ([388,389] )[389,390] ,[390,391] name[393,398] ([398,399] null[399,403] )[403,404] ,[404,405] name[407,414] ([414,415] void[415,419] num[420,421] )[421,422] ,[422,423] name[425,432] ([432,433] string[433,435|434,434]="" )[435,436] ,[436,437] name[439,445] ([445,446] {[446,447] }[447,448] )[448,449] ,[449,450] name[452,458] ([458,459] {[459,460] name[461,464] :[464,465] num[466,467] }[468,469] )[469,470] ,[470,471] name[473,483] ([483,484] )[484,485] )[486,487] ;[487,488] end=489
```

## parses: tree

```
Program[0,489] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,15] name="before"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,57]
      body: ReturnStatement[26,55]
        argument: UnaryExpression[33,54] prefix operator="!"
          argument: BinaryExpression[35,53] operator="<"
            left: UnaryExpression[35,47] prefix operator="typeof"
              argument: Identifier[42,47] name="value"
            right: Literal[50,53] value="u" raw="\"u\""
  body[1]: FunctionDeclaration[58,114]
    id: Identifier[67,72] name="after"
    params: Identifier[73,78] name="value"
    body: BlockStatement[80,114]
      body: ReturnStatement[83,112]
        argument: UnaryExpression[90,111] prefix operator="!"
          argument: BinaryExpression[92,110] operator=">"
            left: UnaryExpression[92,104] prefix operator="typeof"
              argument: Identifier[99,104] name="value"
            right: Literal[107,110] value="u" raw="\"u\""
  body[2]: FunctionDeclaration[115,182]
    id: Identifier[124,131] name="spelled"
    params: Identifier[132,137] name="value"
    body: BlockStatement[139,182]
      body: ReturnStatement[142,180]
        argument: UnaryExpression[149,179] prefix operator="!"
          argument: BinaryExpression[151,178] operator="=="
            left: UnaryExpression[151,163] prefix operator="typeof"
              argument: Identifier[158,163] name="value"
            right: Literal[167,178] value="undefined" raw="\"undefined\""
  body[3]: FunctionDeclaration[183,274]
    id: Identifier[192,198] name="member"
    params: Identifier[199,204] name="value"
    body: BlockStatement[206,274]
      body[0]: IfStatement[209,257]
        test: UnaryExpression[213,238] prefix operator="!"
          argument: BinaryExpression[215,237] operator="<"
            left: UnaryExpression[215,231] prefix operator="typeof"
              argument: MemberExpression[222,231]
                object: Identifier[222,227] name="value"
                property: Identifier[228,231] name="key"
            right: Literal[234,237] value="u" raw="\"u\""
        consequent: ReturnStatement[240,257]
          argument: Literal[247,256] value="missing" raw="\"missing\""
      body[1]: ReturnStatement[259,272]
        argument: Literal[266,271] value="set" raw="\"set\""
  body[4]: FunctionDeclaration[275,345]
    id: Identifier[284,294] name="undeclared"
    body: BlockStatement[297,345]
      body: ReturnStatement[300,343]
        argument: UnaryExpression[307,342] prefix operator="!"
          argument: BinaryExpression[309,341] operator="<"
            left: UnaryExpression[309,335] prefix operator="typeof"
              argument: Identifier[316,335] name="notDeclaredAnywhere"
            right: Literal[338,341] value="u" raw="\"u\""
  body[5]: ExpressionStatement[346,488]
    expression: CallExpression[346,487]
      callee: MemberExpression[346,357]
        object: Identifier[346,353] name="console"
        property: Identifier[354,357] name="log"
      arguments[0]: CallExpression[360,368]
        callee: Identifier[360,366] name="before"
      arguments[1]: CallExpression[371,380]
        callee: Identifier[371,377] name="before"
        arguments: Literal[378,379] value=0 raw="0"
      arguments[2]: CallExpression[383,390]
        callee: Identifier[383,388] name="after"
      arguments[3]: CallExpression[393,404]
        callee: Identifier[393,398] name="after"
        arguments: Literal[399,403] raw="null"
      arguments[4]: CallExpression[407,422]
        callee: Identifier[407,414] name="spelled"
        arguments: UnaryExpression[415,421] prefix operator="void"
          argument: Literal[420,421] value=0 raw="0"
      arguments[5]: CallExpression[425,436]
        callee: Identifier[425,432] name="spelled"
        arguments: Literal[433,435] raw="\"\""
      arguments[6]: CallExpression[439,449]
        callee: Identifier[439,445] name="member"
        arguments: ObjectExpression[446,448]
      arguments[7]: CallExpression[452,470]
        callee: Identifier[452,458] name="member"
        arguments: ObjectExpression[459,469]
          properties: Property[461,467] kind="init"
            key: Identifier[461,464] name="key"
            value: Literal[466,467] value=1 raw="1"
      arguments[8]: CallExpression[473,485]
        callee: Identifier[473,483] name="undeclared"
```

## prints {"mode":"beautify"}: code

```
function before(value) {
  return !(typeof value < "u");
}
function after(value) {
  return !(typeof value > "u");
}
function spelled(value) {
  return !(typeof value == "undefined");
}
function member(value) {
  if (!(typeof value.key < "u")) return "missing";
  return "set";
}
function undeclared() {
  return !(typeof notDeclaredAnywhere < "u");
}
console.log(
  before(),
  before(0),
  after(),
  after(null),
  spelled(void 0),
  spelled(""),
  member({}),
  member({ key: 1 }),
  undeclared()
);
```

## prints {"mode":"minify"}: code

```
function before(value){return!(typeof value<"u")}function after(value){return!(typeof value>"u")}function spelled(value){return!(typeof value=="undefined")}function member(value){if(!(typeof value.key<"u"))return"missing";return"set"}function undeclared(){return!(typeof notDeclaredAnywhere<"u")}console.log(before(),before(0),after(),after(null),spelled(void 0),spelled(""),member({}),member({key:1}),undeclared());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function before(value){return typeof value>"u"}function after(value){return typeof value<"u"}function spelled(value){return typeof value<"u"}function member(value){return typeof value.key<"u"?"set":"missing"}function undeclared(){return typeof notDeclaredAnywhere>"u"}console.log(before(),before(0),after(),after(null),spelled(void 0),spelled(""),member({}),member({key:1}),undeclared());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function before(e){return typeof e>"u"}function after(e){return typeof e<"u"}function spelled(e){return typeof e<"u"}function member(e){return typeof e.key<"u"?"set":"missing"}function undeclared(){return typeof notDeclaredAnywhere>"u"}console.log(before(),before(0),after(),after(null),spelled(void 0),spelled(""),member({}),member({key:1}),undeclared());
```

## prints {"mode":"copy"}: code

```
function before(value) {
	return !(typeof value < "u");
}
function after(value) {
	return !(typeof value > "u");
}
function spelled(value) {
	return !(typeof value == "undefined");
}
function member(value) {
	if (!(typeof value.key < "u")) return "missing";
	return "set";
}
function undeclared() {
	return !(typeof notDeclaredAnywhere < "u");
}
console.log(
	before(),
	before(0),
	after(),
	after(null),
	spelled(void 0),
	spelled(""),
	member({}),
	member({ key: 1 }),
	undeclared()
);

```

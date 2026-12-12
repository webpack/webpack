## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,50] )[50,51] ;[51,52] }[53,54] function[55,63] name[64,72] ([72,73] name[73,74] )[74,75] {[76,77] if[79,81] ([82,83] ([83,84] name[84,88] ([88,89] string[89,96|90,95]="first" )[96,97] ,[97,98] !/~[99,100] name[100,101] )[101,102] )[102,103] name[104,108] ([108,109] string[109,118|110,117]="missing" )[118,119] ;[119,120] }[121,122] function[123,131] name[132,144] ([144,145] name[145,146] )[146,147] {[148,149] if[151,153] ([154,155] ([155,156] name[156,160] ([160,161] string[161,168|162,167]="again" )[168,169] ,[169,170] !/~[171,172] name[172,173] )[173,174] )[174,175] {[176,177] }[179,180] else[181,185] name[186,190] ([190,191] string[191,200|192,199]="present" )[200,201] ;[201,202] }[203,204] name[205,213] ([213,214] num[214,215] )[215,216] ;[216,217] name[218,226] ([226,227] num[227,228] )[228,229] ;[229,230] name[231,243] ([243,244] num[244,245] )[245,246] ;[246,247] name[248,260] ([260,261] num[261,262] )[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] name[277,280] .[280,281] name[281,285] ([285,286] )[286,287] )[287,288] ;[288,289] end=290
```

## parses: tree

```
Program[0,290] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,54]
    id: Identifier[23,27] name="note"
    params: Identifier[28,32] name="name"
    body: BlockStatement[34,54]
      body: ExpressionStatement[37,52]
        expression: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,50] name="name"
  body[2]: FunctionDeclaration[55,122]
    id: Identifier[64,72] name="sequence"
    params: Identifier[73,74] name="a"
    body: BlockStatement[76,122]
      body: IfStatement[79,120]
        test: SequenceExpression[84,101]
          expressions[0]: CallExpression[84,97]
            callee: Identifier[84,88] name="note"
            arguments: Literal[89,96] value="first" raw="\"first\""
          expressions[1]: UnaryExpression[99,101] prefix operator="!"
            argument: Identifier[100,101] name="a"
        consequent: ExpressionStatement[104,120]
          expression: CallExpression[104,119]
            callee: Identifier[104,108] name="note"
            arguments: Literal[109,118] value="missing" raw="\"missing\""
  body[3]: FunctionDeclaration[123,204]
    id: Identifier[132,144] name="sequenceElse"
    params: Identifier[145,146] name="a"
    body: BlockStatement[148,204]
      body: IfStatement[151,202]
        test: SequenceExpression[156,173]
          expressions[0]: CallExpression[156,169]
            callee: Identifier[156,160] name="note"
            arguments: Literal[161,168] value="again" raw="\"again\""
          expressions[1]: UnaryExpression[171,173] prefix operator="!"
            argument: Identifier[172,173] name="a"
        consequent: BlockStatement[176,180]
        alternate: ExpressionStatement[186,202]
          expression: CallExpression[186,201]
            callee: Identifier[186,190] name="note"
            arguments: Literal[191,200] value="present" raw="\"present\""
  body[4]: ExpressionStatement[205,217]
    expression: CallExpression[205,216]
      callee: Identifier[205,213] name="sequence"
      arguments: Literal[214,215] value=0 raw="0"
  body[5]: ExpressionStatement[218,230]
    expression: CallExpression[218,229]
      callee: Identifier[218,226] name="sequence"
      arguments: Literal[227,228] value=1 raw="1"
  body[6]: ExpressionStatement[231,247]
    expression: CallExpression[231,246]
      callee: Identifier[231,243] name="sequenceElse"
      arguments: Literal[244,245] value=0 raw="0"
  body[7]: ExpressionStatement[248,264]
    expression: CallExpression[248,263]
      callee: Identifier[248,260] name="sequenceElse"
      arguments: Literal[261,262] value=1 raw="1"
  body[8]: ExpressionStatement[265,289]
    expression: CallExpression[265,288]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments: CallExpression[277,287]
        callee: MemberExpression[277,285]
          object: Identifier[277,280] name="log"
          property: Identifier[281,285] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(name) {
  log.push(name);
}
function sequence(a) {
  if (note("first"), !a) note("missing");
}
function sequenceElse(a) {
  if (note("again"), !a) {} else note("present");
}
sequence(0);
sequence(1);
sequenceElse(0);
sequenceElse(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(name){log.push(name)}function sequence(a){if(note("first"),!a)note("missing")}function sequenceElse(a){if(note("again"),!a){}else note("present")}sequence(0);sequence(1);sequenceElse(0);sequenceElse(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function sequence(a){note("first"),a||note("missing")}function sequenceElse(a){note("again"),a&&note("present")}sequence(0),sequence(1),sequenceElse(0),sequenceElse(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(name){log.push(name)}function sequence(a){note(`first`),a||note(`missing`)}function sequenceElse(a){note(`again`),a&&note(`present`)}sequence(0),sequence(1),sequenceElse(0),sequenceElse(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(name) {
	log.push(name);
}
function sequence(a) {
	if ((note("first"), !a)) note("missing");
}
function sequenceElse(a) {
	if ((note("again"), !a)) {
	} else note("present");
}
sequence(0);
sequence(1);
sequenceElse(0);
sequenceElse(1);
console.log(log.join());

```

## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] name[44,47] )[47,48] ;[48,49] }[50,51] function[52,60] name[61,66] ([66,67] name[67,70] )[70,71] {[72,73] if[75,77] ([78,79] typeof[79,85] name[86,89] ==/!=/===/!==[90,93] string[94,102|95,101]="object" ||[103,105] name[106,109] ==/!=/===/!==[110,113] null[114,118] )[118,119] name[120,123] ([123,124] string[124,131|125,130]="typed" )[131,132] ;[132,133] }[134,135] function[136,144] name[145,154] ([154,155] name[155,156] ,[156,157] name[158,159] )[159,160] {[161,162] if[164,166] ([167,168] !/~[168,169] ([169,170] name[170,173] ([173,174] string[174,179|175,178]="seq" )[179,180] ,[180,181] name[182,183] )[183,184] )[184,185] name[186,189] ([189,190] string[190,201|191,200]="sequenced" )[201,202] ;[202,203] }[204,205] var[206,209] name[210,216] =[217,218] [[219,220] num[220,221] ,[221,222] num[223,224] ,[224,225] null[226,230] ,[230,231] string[232,234|233,233]="" ,[234,235] num[236,237] ][237,238] ;[238,239] name[240,246] .[246,247] name[247,254] ([254,255] function[255,263] ([264,265] name[265,266] )[266,267] {[268,269] name[271,277] .[277,278] name[278,285] ([285,286] function[286,294] ([295,296] name[296,297] )[297,298] {[299,300] name[303,308] ([308,309] name[309,310] ?[311,312] {[313,314] }[314,315] :[316,317] name[318,319] )[319,320] ;[320,321] name[324,333] ([333,334] name[334,335] ,[335,336] name[337,338] )[338,339] ;[339,340] }[342,343] )[343,344] ;[344,345] }[346,347] )[347,348] ;[348,349] name[350,357] .[357,358] name[358,361] ([361,362] name[362,365] .[365,366] name[366,370] ([370,371] )[371,372] )[372,373] ;[373,374] end=375
```

## parses: tree

```
Program[0,375] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,51]
    id: Identifier[23,26] name="foo"
    params: Identifier[27,30] name="tag"
    body: BlockStatement[32,51]
      body: ExpressionStatement[35,49]
        expression: CallExpression[35,48]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: Identifier[44,47] name="tag"
  body[2]: FunctionDeclaration[52,135]
    id: Identifier[61,66] name="typed"
    params: Identifier[67,70] name="bar"
    body: BlockStatement[72,135]
      body: IfStatement[75,133]
        test: LogicalExpression[79,118] operator="||"
          left: BinaryExpression[79,102] operator="!=="
            left: UnaryExpression[79,89] prefix operator="typeof"
              argument: Identifier[86,89] name="bar"
            right: Literal[94,102] value="object" raw="\"object\""
          right: BinaryExpression[106,118] operator="==="
            left: Identifier[106,109] name="bar"
            right: Literal[114,118] raw="null"
        consequent: ExpressionStatement[120,133]
          expression: CallExpression[120,132]
            callee: Identifier[120,123] name="foo"
            arguments: Literal[124,131] value="typed" raw="\"typed\""
  body[3]: FunctionDeclaration[136,205]
    id: Identifier[145,154] name="sequenced"
    params[0]: Identifier[155,156] name="a"
    params[1]: Identifier[158,159] name="b"
    body: BlockStatement[161,205]
      body: IfStatement[164,203]
        test: UnaryExpression[168,184] prefix operator="!"
          argument: SequenceExpression[170,183]
            expressions[0]: CallExpression[170,180]
              callee: Identifier[170,173] name="foo"
              arguments: Literal[174,179] value="seq" raw="\"seq\""
            expressions[1]: Identifier[182,183] name="b"
        consequent: ExpressionStatement[186,203]
          expression: CallExpression[186,202]
            callee: Identifier[186,189] name="foo"
            arguments: Literal[190,201] value="sequenced" raw="\"sequenced\""
  body[4]: VariableDeclaration[206,239] kind="var"
    declarations: VariableDeclarator[210,238]
      id: Identifier[210,216] name="values"
      init: ArrayExpression[219,238]
        elements[0]: Literal[220,221] value=0 raw="0"
        elements[1]: Literal[223,224] value=1 raw="1"
        elements[2]: Literal[226,230] raw="null"
        elements[3]: Literal[232,234] raw="\"\""
        elements[4]: Literal[236,237] value=2 raw="2"
  body[5]: ExpressionStatement[240,349]
    expression: CallExpression[240,348]
      callee: MemberExpression[240,254]
        object: Identifier[240,246] name="values"
        property: Identifier[247,254] name="forEach"
      arguments: FunctionExpression[255,347]
        params: Identifier[265,266] name="a"
        body: BlockStatement[268,347]
          body: ExpressionStatement[271,345]
            expression: CallExpression[271,344]
              callee: MemberExpression[271,285]
                object: Identifier[271,277] name="values"
                property: Identifier[278,285] name="forEach"
              arguments: FunctionExpression[286,343]
                params: Identifier[296,297] name="b"
                body: BlockStatement[299,343]
                  body[0]: ExpressionStatement[303,321]
                    expression: CallExpression[303,320]
                      callee: Identifier[303,308] name="typed"
                      arguments: ConditionalExpression[309,319]
                        test: Identifier[309,310] name="a"
                        consequent: ObjectExpression[313,315]
                        alternate: Identifier[318,319] name="b"
                  body[1]: ExpressionStatement[324,340]
                    expression: CallExpression[324,339]
                      callee: Identifier[324,333] name="sequenced"
                      arguments[0]: Identifier[334,335] name="a"
                      arguments[1]: Identifier[337,338] name="b"
  body[6]: ExpressionStatement[350,374]
    expression: CallExpression[350,373]
      callee: MemberExpression[350,361]
        object: Identifier[350,357] name="console"
        property: Identifier[358,361] name="log"
      arguments: CallExpression[362,372]
        callee: MemberExpression[362,370]
          object: Identifier[362,365] name="log"
          property: Identifier[366,370] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function foo(tag) {
  log.push(tag);
}
function typed(bar) {
  if (typeof bar !== "object" || bar === null) foo("typed");
}
function sequenced(a, b) {
  if (!(foo("seq"), b)) foo("sequenced");
}
var values = [0, 1, null, "", 2];
values.forEach(
  function(a) {
    values.forEach(
      function(b) {
        typed(a ? {} : b);
        sequenced(a, b);
      }
    );
  }
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function foo(tag){log.push(tag)}function typed(bar){if(typeof bar!=="object"||bar===null)foo("typed")}function sequenced(a,b){if(!(foo("seq"),b))foo("sequenced")}var values=[0,1,null,"",2];values.forEach(function(a){values.forEach(function(b){typed(a?{}:b);sequenced(a,b)})});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function foo(tag){log.push(tag)}function typed(bar){"object"==typeof bar&&bar||foo("typed")}function sequenced(a,b){!(foo("seq"),b)&&foo("sequenced")}var values=[0,1,null,"",2];values.forEach(function(a){values.forEach(function(b){typed(a?{}:b),sequenced(a,b)})}),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function foo(tag){log.push(tag)}function typed(bar){`object`==typeof bar&&bar||foo(`typed`)}function sequenced(a,b){!(foo(`seq`),b)&&foo(`sequenced`)}var values=[0,1,null,``,2];values.forEach(function(a){values.forEach(function(b){typed(a?{}:b),sequenced(a,b)})}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function foo(tag) {
	log.push(tag);
}
function typed(bar) {
	if (typeof bar !== "object" || bar === null) foo("typed");
}
function sequenced(a, b) {
	if (!(foo("seq"), b)) foo("sequenced");
}
var values = [0, 1, null, "", 2];
values.forEach(function (a) {
	values.forEach(function (b) {
		typed(a ? {} : b);
		sequenced(a, b);
	});
});
console.log(log.join());

```

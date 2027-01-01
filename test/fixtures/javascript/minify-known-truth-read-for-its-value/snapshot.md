## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] string[63,65|64,64]="" ;[65,66] }[67,68] function[69,77] name[78,83] ([83,84] name[84,89] )[89,90] {[91,92] name[94,97] .[97,98] name[98,102] ([102,103] name[103,109] ([109,110] ([110,111] string[111,114|112,113]="0" +/-[115,116] name[117,121] ([121,122] string[122,129|123,128]="added" )[129,130] )[130,131] &&[132,134] name[135,140] )[140,141] )[141,142] ;[142,143] }[144,145] name[146,151] ([151,152] string[152,158|153,157]="kept" )[158,159] ;[159,160] name[161,166] ([166,167] num[167,168] )[168,169] ;[169,170] function[171,179] name[180,186] ([186,187] name[187,192] )[192,193] {[194,195] name[197,200] .[200,201] name[201,205] ([205,206] name[206,212] ([212,213] ([213,214] name[214,218] ([218,219] string[219,227|220,226]="either" )[227,228] ||[229,231] string[232,235|233,234]="a" +/-[236,237] name[238,242] ([242,243] string[243,247|244,246]="or" )[247,248] )[248,249] &&[250,252] name[253,258] )[258,259] )[259,260] ;[260,261] }[262,263] name[264,270] ([270,271] string[271,277|272,276]="both" )[277,278] ;[278,279] name[280,286] ([286,287] null[287,291] )[291,292] ;[292,293] function[294,302] name[303,310] ([310,311] name[311,316] )[316,317] {[318,319] name[321,324] .[324,325] name[325,329] ([329,330] name[330,336] ([336,337] !/~[337,338] ([338,339] string[339,342|340,341]="a" +/-[343,344] name[345,349] ([349,350] string[350,359|351,358]="negated" )[359,360] )[360,361] ||[362,364] name[365,370] )[370,371] )[371,372] ;[372,373] }[374,375] name[376,383] ([383,384] string[384,390|385,389]="last" )[390,391] ;[391,392] name[393,400] ([400,401] false[401,406] )[406,407] ;[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,424] .[424,425] name[425,429] ([429,430] string[430,433|431,432]="|" )[433,434] )[434,435] ;[435,436] end=437
```

## parses: tree

```
Program[0,437] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,68]
    id: Identifier[23,27] name="show"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,68]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,66]
        argument: Literal[63,65] raw="\"\""
  body[2]: FunctionDeclaration[69,145]
    id: Identifier[78,83] name="added"
    params: Identifier[84,89] name="value"
    body: BlockStatement[91,145]
      body: ExpressionStatement[94,143]
        expression: CallExpression[94,142]
          callee: MemberExpression[94,102]
            object: Identifier[94,97] name="log"
            property: Identifier[98,102] name="push"
          arguments: CallExpression[103,141]
            callee: Identifier[103,109] name="String"
            arguments: LogicalExpression[110,140] operator="&&"
              left: BinaryExpression[111,130] operator="+"
                left: Literal[111,114] value="0" raw="\"0\""
                right: CallExpression[117,130]
                  callee: Identifier[117,121] name="show"
                  arguments: Literal[122,129] value="added" raw="\"added\""
              right: Identifier[135,140] name="value"
  body[3]: ExpressionStatement[146,160]
    expression: CallExpression[146,159]
      callee: Identifier[146,151] name="added"
      arguments: Literal[152,158] value="kept" raw="\"kept\""
  body[4]: ExpressionStatement[161,170]
    expression: CallExpression[161,169]
      callee: Identifier[161,166] name="added"
      arguments: Literal[167,168] value=0 raw="0"
  body[5]: FunctionDeclaration[171,263]
    id: Identifier[180,186] name="either"
    params: Identifier[187,192] name="value"
    body: BlockStatement[194,263]
      body: ExpressionStatement[197,261]
        expression: CallExpression[197,260]
          callee: MemberExpression[197,205]
            object: Identifier[197,200] name="log"
            property: Identifier[201,205] name="push"
          arguments: CallExpression[206,259]
            callee: Identifier[206,212] name="String"
            arguments: LogicalExpression[213,258] operator="&&"
              left: LogicalExpression[214,248] operator="||"
                left: CallExpression[214,228]
                  callee: Identifier[214,218] name="show"
                  arguments: Literal[219,227] value="either" raw="\"either\""
                right: BinaryExpression[232,248] operator="+"
                  left: Literal[232,235] value="a" raw="\"a\""
                  right: CallExpression[238,248]
                    callee: Identifier[238,242] name="show"
                    arguments: Literal[243,247] value="or" raw="\"or\""
              right: Identifier[253,258] name="value"
  body[6]: ExpressionStatement[264,279]
    expression: CallExpression[264,278]
      callee: Identifier[264,270] name="either"
      arguments: Literal[271,277] value="both" raw="\"both\""
  body[7]: ExpressionStatement[280,293]
    expression: CallExpression[280,292]
      callee: Identifier[280,286] name="either"
      arguments: Literal[287,291] raw="null"
  body[8]: FunctionDeclaration[294,375]
    id: Identifier[303,310] name="negated"
    params: Identifier[311,316] name="value"
    body: BlockStatement[318,375]
      body: ExpressionStatement[321,373]
        expression: CallExpression[321,372]
          callee: MemberExpression[321,329]
            object: Identifier[321,324] name="log"
            property: Identifier[325,329] name="push"
          arguments: CallExpression[330,371]
            callee: Identifier[330,336] name="String"
            arguments: LogicalExpression[337,370] operator="||"
              left: UnaryExpression[337,361] prefix operator="!"
                argument: BinaryExpression[339,360] operator="+"
                  left: Literal[339,342] value="a" raw="\"a\""
                  right: CallExpression[345,360]
                    callee: Identifier[345,349] name="show"
                    arguments: Literal[350,359] value="negated" raw="\"negated\""
              right: Identifier[365,370] name="value"
  body[9]: ExpressionStatement[376,392]
    expression: CallExpression[376,391]
      callee: Identifier[376,383] name="negated"
      arguments: Literal[384,390] value="last" raw="\"last\""
  body[10]: ExpressionStatement[393,408]
    expression: CallExpression[393,407]
      callee: Identifier[393,400] name="negated"
      arguments: Literal[401,406] value=false raw="false"
  body[11]: ExpressionStatement[409,436]
    expression: CallExpression[409,435]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments: CallExpression[421,434]
        callee: MemberExpression[421,429]
          object: Identifier[421,424] name="log"
          property: Identifier[425,429] name="join"
        arguments: Literal[430,433] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var log = [];
function show(value) {
  log.push(value);
  return "";
}
function added(value) {
  log.push(String("0" + show("added") && value));
}
added("kept");
added(0);
function either(value) {
  log.push(String((show("either") || "a" + show("or")) && value));
}
either("both");
either(null);
function negated(value) {
  log.push(String(!("a" + show("negated")) || value));
}
negated("last");
negated(false);
console.log(log.join("|"));
```

## prints {"mode":"minify"}: code

```
var log=[];function show(value){log.push(value);return""}function added(value){log.push(String("0"+show("added")&&value))}added("kept");added(0);function either(value){log.push(String((show("either")||"a"+show("or"))&&value))}either("both");either(null);function negated(value){log.push(String(!("a"+show("negated"))||value))}negated("last");negated(false);console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var log=[];function show(value){return log.push(value),""}function added(value){log.push(String("0"+show("added")&&value))}added("kept"),added(0);function either(value){log.push(String((show("either")||"a"+show("or"))&&value))}either("both"),either(null);function negated(value){log.push(String((""+show("negated"),value)))}negated("last"),negated(!1),console.log(log.join("|"));
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{},"mangle":true}: code

```
var log=[];function show(e){return log.push(e),``}function added(e){log.push(String(`0`+show(`added`)&&e))}added(`kept`),added(0);function either(e){log.push(String((show(`either`)||`a`+show(`or`))&&e))}either(`both`),either(null);function negated(e){log.push(String((``+show(`negated`),e)))}negated(`last`),negated(!1),console.log(log.join(`|`));
```

## prints {"mode":"copy"}: code

```
var log = [];
function show(value) {
	log.push(value);
	return "";
}
function added(value) {
	log.push(String(("0" + show("added")) && value));
}
added("kept");
added(0);
function either(value) {
	log.push(String((show("either") || "a" + show("or")) && value));
}
either("both");
either(null);
function negated(value) {
	log.push(String(!("a" + show("negated")) || value));
}
negated("last");
negated(false);
console.log(log.join("|"));

```

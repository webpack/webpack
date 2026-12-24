## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] }[55,56] function[57,65] name[66,72] ([72,73] )[73,74] {[75,76] var[78,81] name[82,86] =[87,88] ([89,90] )[90,91] =>[92,94] num[95,96] ;[96,97] ([99,100] name[100,104] ([104,105] string[105,113|106,112]="picked" )[113,114] ,[114,115] name[116,120] )[120,121] ?[122,123] name[124,128] ([128,129] string[129,134|130,133]="yes" )[134,135] :[136,137] name[138,142] ([142,143] string[143,147|144,146]="no" )[147,148] ;[148,149] }[150,151] function[152,160] name[161,167] ([167,168] )[168,169] {[170,171] var[173,176] name[177,181] =[182,183] ([184,185] )[185,186] =>[187,189] num[190,191] ;[191,192] ([194,195] name[195,199] ([199,200] string[200,208|201,207]="joined" )[208,209] ,[209,210] name[211,215] )[215,216] &&[217,219] name[220,224] ([224,225] string[225,230|226,229]="and" )[230,231] ;[231,232] }[233,234] function[235,243] name[244,250] ([250,251] name[251,256] )[256,257] {[258,259] var[261,264] name[265,269] =[270,271] ([272,273] )[273,274] =>[275,277] name[278,283] ;[283,284] if[286,288] ([289,290] ([290,291] void[291,295] num[296,297] &&[298,300] name[301,306] ,[306,307] name[308,312] )[312,313] )[313,314] name[315,319] ([319,320] string[320,326|321,325]="test" )[326,327] ;[327,328] else[330,334] name[335,339] ([339,340] string[340,346|341,345]="else" )[346,347] ;[347,348] }[349,350] name[351,357] ([357,358] )[358,359] ;[359,360] name[361,367] ([367,368] )[368,369] ;[369,370] name[371,377] ([377,378] num[378,379] )[379,380] ;[380,381] name[382,389] .[389,390] name[390,393] ([393,394] name[394,397] .[397,398] name[398,402] ([402,403] )[403,404] )[404,405] ;[405,406] end=407
```

## parses: tree

```
Program[0,407] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,56]
      body: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
  body[2]: FunctionDeclaration[57,151]
    id: Identifier[66,72] name="picked"
    body: BlockStatement[75,151]
      body[0]: VariableDeclaration[78,97] kind="var"
        declarations: VariableDeclarator[82,96]
          id: Identifier[82,86] name="made"
          init: ArrowFunctionExpression[89,96] expression
            body: Literal[95,96] value=1 raw="1"
      body[1]: ExpressionStatement[99,149]
        expression: ConditionalExpression[99,148]
          test: SequenceExpression[100,120]
            expressions[0]: CallExpression[100,114]
              callee: Identifier[100,104] name="note"
              arguments: Literal[105,113] value="picked" raw="\"picked\""
            expressions[1]: Identifier[116,120] name="made"
          consequent: CallExpression[124,135]
            callee: Identifier[124,128] name="note"
            arguments: Literal[129,134] value="yes" raw="\"yes\""
          alternate: CallExpression[138,148]
            callee: Identifier[138,142] name="note"
            arguments: Literal[143,147] value="no" raw="\"no\""
  body[3]: FunctionDeclaration[152,234]
    id: Identifier[161,167] name="joined"
    body: BlockStatement[170,234]
      body[0]: VariableDeclaration[173,192] kind="var"
        declarations: VariableDeclarator[177,191]
          id: Identifier[177,181] name="made"
          init: ArrowFunctionExpression[184,191] expression
            body: Literal[190,191] value=1 raw="1"
      body[1]: ExpressionStatement[194,232]
        expression: LogicalExpression[194,231] operator="&&"
          left: SequenceExpression[195,215]
            expressions[0]: CallExpression[195,209]
              callee: Identifier[195,199] name="note"
              arguments: Literal[200,208] value="joined" raw="\"joined\""
            expressions[1]: Identifier[211,215] name="made"
          right: CallExpression[220,231]
            callee: Identifier[220,224] name="note"
            arguments: Literal[225,230] value="and" raw="\"and\""
  body[4]: FunctionDeclaration[235,350]
    id: Identifier[244,250] name="tested"
    params: Identifier[251,256] name="value"
    body: BlockStatement[258,350]
      body[0]: VariableDeclaration[261,284] kind="var"
        declarations: VariableDeclarator[265,283]
          id: Identifier[265,269] name="made"
          init: ArrowFunctionExpression[272,283] expression
            body: Identifier[278,283] name="value"
      body[1]: IfStatement[286,348]
        test: SequenceExpression[291,312]
          expressions[0]: LogicalExpression[291,306] operator="&&"
            left: UnaryExpression[291,297] prefix operator="void"
              argument: Literal[296,297] value=0 raw="0"
            right: Identifier[301,306] name="value"
          expressions[1]: Identifier[308,312] name="made"
        consequent: ExpressionStatement[315,328]
          expression: CallExpression[315,327]
            callee: Identifier[315,319] name="note"
            arguments: Literal[320,326] value="test" raw="\"test\""
        alternate: ExpressionStatement[335,348]
          expression: CallExpression[335,347]
            callee: Identifier[335,339] name="note"
            arguments: Literal[340,346] value="else" raw="\"else\""
  body[5]: ExpressionStatement[351,360]
    expression: CallExpression[351,359]
      callee: Identifier[351,357] name="picked"
  body[6]: ExpressionStatement[361,370]
    expression: CallExpression[361,369]
      callee: Identifier[361,367] name="joined"
  body[7]: ExpressionStatement[371,381]
    expression: CallExpression[371,380]
      callee: Identifier[371,377] name="tested"
      arguments: Literal[378,379] value=1 raw="1"
  body[8]: ExpressionStatement[382,406]
    expression: CallExpression[382,405]
      callee: MemberExpression[382,393]
        object: Identifier[382,389] name="console"
        property: Identifier[390,393] name="log"
      arguments: CallExpression[394,404]
        callee: MemberExpression[394,402]
          object: Identifier[394,397] name="log"
          property: Identifier[398,402] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
}
function picked() {
  var made = () => 1;
  (note("picked"), made) ? note("yes") : note("no");
}
function joined() {
  var made = () => 1;
  (note("joined"), made) && note("and");
}
function tested(value) {
  var made = () => value;
  if (void 0 && value, made) note("test"); else note("else");
}
picked();
joined();
tested(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value)}function picked(){var made=()=>1;(note("picked"),made)?note("yes"):note("no")}function joined(){var made=()=>1;(note("joined"),made)&&note("and")}function tested(value){var made=()=>value;if(void 0&&value,made)note("test");else note("else")}picked();joined();tested(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function note(e){log.push(e)}function picked(){(note("picked"),()=>1)?note("yes"):note("no")}function joined(){(note("joined"),()=>1)&&note("and")}function tested(e){note((()=>e)?"test":"else")}picked(),joined(),tested(1),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function note(value){log.push(value)}(note("picked"),()=>1)?note("yes"):note("no");(note("joined"),()=>1)&&note("and"),note((()=>1)?"test":"else"),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
}
function picked() {
	var made = () => 1;
	(note("picked"), made) ? note("yes") : note("no");
}
function joined() {
	var made = () => 1;
	(note("joined"), made) && note("and");
}
function tested(value) {
	var made = () => value;
	if ((void 0 && value, made)) note("test");
	else note("else");
}
picked();
joined();
tested(1);
console.log(log.join());

```

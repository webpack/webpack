## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,30] ([30,31] )[31,32] {[33,34] name[36,43] .[43,44] name[44,47] ([47,48] string[48,56|49,55]="report" )[56,57] ;[57,58] }[59,60] function[61,69] name[70,73] ([73,74] )[74,75] {[76,77] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] name[96,99] ([99,100] )[100,101] ;[101,102] name[103,106] ([106,107] )[107,108] ;[108,109] function[110,118] name[119,123] ([123,124] )[124,125] {[126,127] name[129,136] .[136,137] name[137,140] ([140,141] string[141,147|142,146]="warn" )[147,148] ;[148,149] }[150,151] function[152,160] name[161,165] ([165,166] )[166,167] {[168,169] try[171,174] {[175,176] name[179,183] ([183,184] name[184,189] )[189,190] ;[190,191] }[193,194] catch[195,200] ([201,202] name[202,207] )[207,208] {[209,210] name[213,220] .[220,221] name[221,224] ([224,225] string[225,236|226,235]="dead zone" )[236,237] ;[237,238] }[240,241] }[242,243] name[244,248] ([248,249] )[249,250] ;[250,251] name[252,255] name[256,261] =[262,263] num[264,265] ;[265,266] name[267,271] ([271,272] )[272,273] ;[273,274] function[275,283] name[284,291] ([291,292] )[292,293] {[294,295] name[297,304] .[304,305] name[305,308] ([308,309] name[309,318] .[318,319] name[319,325] )[325,326] ;[326,327] }[328,329] function[330,338] name[339,343] ([343,344] )[344,345] {[346,347] name[349,356] ([356,357] name[357,362] )[362,363] ;[363,364] }[365,366] name[367,371] ([371,372] )[372,373] ;[373,374] name[375,379] ([379,380] )[380,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=1 raw="1"
  body[1]: FunctionDeclaration[15,60]
    id: Identifier[24,30] name="report"
    body: BlockStatement[33,60]
      body: ExpressionStatement[36,58]
        expression: CallExpression[36,57]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments: Literal[48,56] value="report" raw="\"report\""
  body[2]: FunctionDeclaration[61,95]
    id: Identifier[70,73] name="run"
    body: BlockStatement[76,95]
      body: ExpressionStatement[79,93]
        expression: CallExpression[79,92]
          callee: Identifier[79,85] name="report"
          arguments: Identifier[86,91] name="count"
  body[3]: ExpressionStatement[96,102]
    expression: CallExpression[96,101]
      callee: Identifier[96,99] name="run"
  body[4]: ExpressionStatement[103,109]
    expression: CallExpression[103,108]
      callee: Identifier[103,106] name="run"
  body[5]: FunctionDeclaration[110,151]
    id: Identifier[119,123] name="warn"
    body: BlockStatement[126,151]
      body: ExpressionStatement[129,149]
        expression: CallExpression[129,148]
          callee: MemberExpression[129,140]
            object: Identifier[129,136] name="console"
            property: Identifier[137,140] name="log"
          arguments: Literal[141,147] value="warn" raw="\"warn\""
  body[6]: FunctionDeclaration[152,243]
    id: Identifier[161,165] name="late"
    body: BlockStatement[168,243]
      body: TryStatement[171,241]
        block: BlockStatement[175,194]
          body: ExpressionStatement[179,191]
            expression: CallExpression[179,190]
              callee: Identifier[179,183] name="warn"
              arguments: Identifier[184,189] name="later"
        handler: CatchClause[195,241]
          param: Identifier[202,207] name="error"
          body: BlockStatement[209,241]
            body: ExpressionStatement[213,238]
              expression: CallExpression[213,237]
                callee: MemberExpression[213,224]
                  object: Identifier[213,220] name="console"
                  property: Identifier[221,224] name="log"
                arguments: Literal[225,236] value="dead zone" raw="\"dead zone\""
  body[7]: ExpressionStatement[244,251]
    expression: CallExpression[244,250]
      callee: Identifier[244,248] name="late"
  body[8]: VariableDeclaration[252,266] kind="let"
    declarations: VariableDeclarator[256,265]
      id: Identifier[256,261] name="later"
      init: Literal[264,265] value=2 raw="2"
  body[9]: ExpressionStatement[267,274]
    expression: CallExpression[267,273]
      callee: Identifier[267,271] name="late"
  body[10]: FunctionDeclaration[275,329]
    id: Identifier[284,291] name="counted"
    body: BlockStatement[294,329]
      body: ExpressionStatement[297,327]
        expression: CallExpression[297,326]
          callee: MemberExpression[297,308]
            object: Identifier[297,304] name="console"
            property: Identifier[305,308] name="log"
          arguments: MemberExpression[309,325]
            object: Identifier[309,318] name="arguments"
            property: Identifier[319,325] name="length"
  body[11]: FunctionDeclaration[330,366]
    id: Identifier[339,343] name="pass"
    body: BlockStatement[346,366]
      body: ExpressionStatement[349,364]
        expression: CallExpression[349,363]
          callee: Identifier[349,356] name="counted"
          arguments: Identifier[357,362] name="count"
  body[12]: ExpressionStatement[367,374]
    expression: CallExpression[367,373]
      callee: Identifier[367,371] name="pass"
  body[13]: ExpressionStatement[375,382]
    expression: CallExpression[375,381]
      callee: Identifier[375,379] name="pass"
```

## prints {"mode":"beautify"}: code

```
var count = 1;
function report() {
  console.log("report");
}
function run() {
  report(count);
}
run();
run();
function warn() {
  console.log("warn");
}
function late() {
  try {
    warn(later);
  } catch (error) {
    console.log("dead zone");
  }
}
late();
let later = 2;
late();
function counted() {
  console.log(arguments.length);
}
function pass() {
  counted(count);
}
pass();
pass();
```

## prints {"mode":"minify"}: code

```
var count=1;function report(){console.log("report")}function run(){report(count)}run();run();function warn(){console.log("warn")}function late(){try{warn(later)}catch(error){console.log("dead zone")}}late();let later=2;late();function counted(){console.log(arguments.length)}function pass(){counted(count)}pass();pass();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(){console.log("report")}run();run();function late(){try{(function(){console.log("warn")})(later)}catch(error){console.log("dead zone")}}late();let later=2;late();function counted(){console.log(arguments.length)}function pass(){counted(1)}pass();pass();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=1;function report(){console.log("report")}function run(){report()}run();run();function warn(){console.log("warn")}function late(){try{warn(later)}catch(error){console.log("dead zone")}}late();let later=2;late();function counted(){console.log(arguments.length)}function pass(){counted(count)}pass();pass();
```

## prints {"mode":"copy"}: code

```
var count = 1;
function report() {
	console.log("report");
}
function run() {
	report(count);
}
run();
run();
function warn() {
	console.log("warn");
}
function late() {
	try {
		warn(later);
	} catch (error) {
		console.log("dead zone");
	}
}
late();
let later = 2;
late();
function counted() {
	console.log(arguments.length);
}
function pass() {
	counted(count);
}
pass();
pass();

```

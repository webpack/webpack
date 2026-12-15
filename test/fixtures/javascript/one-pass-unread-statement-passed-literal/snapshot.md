## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,141|78,141|76,78]// var[142,145] name[146,147] =[148,149] num[150,151] ;[151,152] function[153,161] name[162,163] ([163,164] name[164,165] ,[165,166] name[167,168] )[168,169] {[170,171] name[173,180] .[180,181] name[181,184] ([184,185] name[185,189] .[189,190] name[190,199] ([199,200] name[200,201] )[201,202] ,[202,203] name[204,205] )[205,206] ;[206,207] }[208,209] function[210,218] name[219,220] ([220,221] )[221,222] {[223,224] return[226,232] num[233,234] ;[234,235] }[236,237] ([238,239] function[239,247] ([248,249] name[249,250] ,[250,251] name[252,253] )[253,254] {[255,256] name[258,259] ([259,260] name[260,261] ,[261,262] name[263,264] )[264,265] ;[265,266] }[267,268] )[268,269] ([269,270] {[270,271] name[272,277] :[277,278] name[279,280] }[281,282] ,[282,283] name[284,285] ([285,286] )[286,287] )[287,288] ;[288,289] ([290,291] function[291,299] ([300,301] name[301,302] ,[302,303] name[304,305] ,[305,306] name[307,308] )[308,309] {[310,311] name[313,314] ([314,315] name[315,316] ,[316,317] name[318,319] )[319,320] ;[320,321] }[322,323] )[323,324] ([324,325] name[325,326] ([326,327] )[327,328] ,[328,329] {[330,331] name[332,337] :[337,338] name[339,340] }[341,342] ,[342,343] name[344,345] ([345,346] )[346,347] )[347,348] ;[348,349] ([350,351] function[351,359] ([360,361] name[361,362] ,[362,363] name[364,365] )[365,366] {[367,368] name[370,371] ([371,372] name[372,373] ,[373,374] name[375,376] )[376,377] ;[377,378] }[379,380] )[380,381] ([381,382] name[382,383] ,[383,384] name[385,386] ([386,387] )[387,388] )[388,389] ;[389,390] end=391
```

## parses: tree

```
Program[0,391] sourceType="module"
  body[0]: VariableDeclaration[142,152] kind="var"
    declarations: VariableDeclarator[146,151]
      id: Identifier[146,147] name="v"
      init: Literal[150,151] value=1 raw="1"
  body[1]: FunctionDeclaration[153,209]
    id: Identifier[162,163] name="g"
    params[0]: Identifier[164,165] name="a"
    params[1]: Identifier[167,168] name="b"
    body: BlockStatement[170,209]
      body: ExpressionStatement[173,207]
        expression: CallExpression[173,206]
          callee: MemberExpression[173,184]
            object: Identifier[173,180] name="console"
            property: Identifier[181,184] name="log"
          arguments[0]: CallExpression[185,202]
            callee: MemberExpression[185,199]
              object: Identifier[185,189] name="JSON"
              property: Identifier[190,199] name="stringify"
            arguments: Identifier[200,201] name="a"
          arguments[1]: Identifier[204,205] name="b"
  body[2]: FunctionDeclaration[210,237]
    id: Identifier[219,220] name="h"
    body: BlockStatement[223,237]
      body: ReturnStatement[226,235]
        argument: Literal[233,234] value=2 raw="2"
  body[3]: ExpressionStatement[238,289]
    expression: CallExpression[238,288]
      callee: FunctionExpression[239,268]
        params[0]: Identifier[249,250] name="a"
        params[1]: Identifier[252,253] name="b"
        body: BlockStatement[255,268]
          body: ExpressionStatement[258,266]
            expression: CallExpression[258,265]
              callee: Identifier[258,259] name="g"
              arguments[0]: Identifier[260,261] name="a"
              arguments[1]: Identifier[263,264] name="b"
      arguments[0]: ObjectExpression[270,282]
        properties: Property[272,280] kind="init"
          key: Identifier[272,277] name="large"
          value: Identifier[279,280] name="v"
      arguments[1]: CallExpression[284,287]
        callee: Identifier[284,285] name="h"
  body[4]: ExpressionStatement[290,349]
    expression: CallExpression[290,348]
      callee: FunctionExpression[291,323]
        params[0]: Identifier[301,302] name="a"
        params[1]: Identifier[304,305] name="b"
        params[2]: Identifier[307,308] name="c"
        body: BlockStatement[310,323]
          body: ExpressionStatement[313,321]
            expression: CallExpression[313,320]
              callee: Identifier[313,314] name="g"
              arguments[0]: Identifier[315,316] name="a"
              arguments[1]: Identifier[318,319] name="c"
      arguments[0]: CallExpression[325,328]
        callee: Identifier[325,326] name="h"
      arguments[1]: ObjectExpression[330,342]
        properties: Property[332,340] kind="init"
          key: Identifier[332,337] name="large"
          value: Identifier[339,340] name="v"
      arguments[2]: CallExpression[344,347]
        callee: Identifier[344,345] name="h"
  body[5]: ExpressionStatement[350,390]
    expression: CallExpression[350,389]
      callee: FunctionExpression[351,380]
        params[0]: Identifier[361,362] name="a"
        params[1]: Identifier[364,365] name="b"
        body: BlockStatement[367,380]
          body: ExpressionStatement[370,378]
            expression: CallExpression[370,377]
              callee: Identifier[370,371] name="g"
              arguments[0]: Identifier[372,373] name="a"
              arguments[1]: Identifier[375,376] name="b"
      arguments[0]: Identifier[382,383] name="v"
      arguments[1]: CallExpression[385,388]
        callee: Identifier[385,386] name="h"
```

## prints {"mode":"beautify"}: code

```
var v = 1;
function g(a, b) {
  console.log(JSON.stringify(a), b);
}
function h() {
  return 2;
}
(
  function(a, b) {
    g(a, b);
  }
)({ large: v }, h());
(
  function(a, b, c) {
    g(a, c);
  }
)(h(), { large: v }, h());
(
  function(a, b) {
    g(a, b);
  }
)(v, h());
```

## prints {"mode":"minify"}: code

```
var v=1;function g(a,b){console.log(JSON.stringify(a),b)}function h(){return 2}(function(a,b){g(a,b)})({large:v},h());(function(a,b,c){g(a,c)})(h(),{large:v},h());(function(a,b){g(a,b)})(v,h());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function g(a,b){console.log(JSON.stringify(a),b)}g({large:1},2),function(a,b,c){g(a,c)}(2,0,2),g(1,2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var v=1;function g(a,b){console.log(JSON.stringify(a),b)}function h(){return 2}(function(a,b){g(a,b)})({large:v},h());(function(a,b,c){g(a,c)})(h(),0,h());(function(a,b){g(a,b)})(v,h());
```

## prints {"mode":"copy"}: code

```
// A call printing as its one statement prints its other parameters as what
// is passed: one passed a literal holding a name keeps the call.
var v = 1;
function g(a, b) {
	console.log(JSON.stringify(a), b);
}
function h() {
	return 2;
}
(function (a, b) {
	g(a, b);
})({ large: v }, h());
(function (a, b, c) {
	g(a, c);
})(h(), { large: v }, h());
(function (a, b) {
	g(a, b);
})(v, h());

```

## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="made" )[37,38] ;[38,39] return[41,47] num[48,49] ;[49,50] }[51,52] function[53,61] name[62,66] ([66,67] name[67,68] )[68,69] {[70,71] name[73,80] .[80,81] name[81,84] ([84,85] name[85,86] )[86,87] ;[87,88] }[89,90] var[91,94] name[95,100] =[101,102] [[103,104] name[104,108] ([108,109] )[109,110] ][110,111] ;[111,112] name[113,117] ([117,118] name[118,123] )[123,124] ;[124,125] var[126,129] name[130,135] ;[135,136] ([137,138] function[138,146] ([147,148] name[148,149] )[149,150] {[151,152] name[154,161] .[161,162] name[162,165] ([165,166] [[166,167] name[167,168] ][168,169] )[169,170] ;[170,171] }[172,173] )[173,174] ([174,175] name[175,180] )[180,181] ;[181,182] ([183,184] function[184,192] ([193,194] )[194,195] {[196,197] function[199,207] name[208,213] ([213,214] name[214,215] )[215,216] {[217,218] name[221,228] .[228,229] name[229,232] ([232,233] name[233,234] ,[234,235] name[236,237] )[237,238] ;[238,239] }[241,242] var[244,247] name[248,253] ;[253,254] name[256,261] ([261,262] name[262,267] )[267,268] ;[268,269] }[270,271] )[271,272] ([272,273] )[273,274] ;[274,275] end=276
```

## parses: tree

```
Program[0,276] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,52]
      body[0]: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="made" raw="\"made\""
      body[1]: ReturnStatement[41,50]
        argument: Literal[48,49] value=3 raw="3"
  body[1]: FunctionDeclaration[53,90]
    id: Identifier[62,66] name="show"
    params: Identifier[67,68] name="x"
    body: BlockStatement[70,90]
      body: ExpressionStatement[73,88]
        expression: CallExpression[73,87]
          callee: MemberExpression[73,84]
            object: Identifier[73,80] name="console"
            property: Identifier[81,84] name="log"
          arguments: Identifier[85,86] name="x"
  body[2]: VariableDeclaration[91,112] kind="var"
    declarations: VariableDeclarator[95,111]
      id: Identifier[95,100] name="value"
      init: ArrayExpression[103,111]
        elements: CallExpression[104,110]
          callee: Identifier[104,108] name="make"
  body[3]: ExpressionStatement[113,125]
    expression: CallExpression[113,124]
      callee: Identifier[113,117] name="show"
      arguments: Identifier[118,123] name="value"
  body[4]: VariableDeclaration[126,136] kind="var"
    declarations: VariableDeclarator[130,135]
      id: Identifier[130,135] name="unset"
  body[5]: ExpressionStatement[137,182]
    expression: CallExpression[137,181]
      callee: FunctionExpression[138,173]
        params: Identifier[148,149] name="x"
        body: BlockStatement[151,173]
          body: ExpressionStatement[154,171]
            expression: CallExpression[154,170]
              callee: MemberExpression[154,165]
                object: Identifier[154,161] name="console"
                property: Identifier[162,165] name="log"
              arguments: ArrayExpression[166,169]
                elements: Identifier[167,168] name="x"
      arguments: Identifier[175,180] name="unset"
  body[6]: ExpressionStatement[183,275]
    expression: CallExpression[183,274]
      callee: FunctionExpression[184,271]
        body: BlockStatement[196,271]
          body[0]: FunctionDeclaration[199,242]
            id: Identifier[208,213] name="twice"
            params: Identifier[214,215] name="x"
            body: BlockStatement[217,242]
              body: ExpressionStatement[221,239]
                expression: CallExpression[221,238]
                  callee: MemberExpression[221,232]
                    object: Identifier[221,228] name="console"
                    property: Identifier[229,232] name="log"
                  arguments[0]: Identifier[233,234] name="x"
                  arguments[1]: Identifier[236,237] name="x"
          body[1]: VariableDeclaration[244,254] kind="var"
            declarations: VariableDeclarator[248,253]
              id: Identifier[248,253] name="inner"
          body[2]: ExpressionStatement[256,269]
            expression: CallExpression[256,268]
              callee: Identifier[256,261] name="twice"
              arguments: Identifier[262,267] name="inner"
```

## prints {"mode":"beautify"}: code

```
function make() {
  console.log("made");
  return 3;
}
function show(x) {
  console.log(x);
}
var value = [make()];
show(value);
var unset;
(
  function (x) {
    console.log([x]);
  }
)(unset);
(
  function () {
    function twice(x) {
      console.log(x, x);
    }
    var inner;
    twice(inner);
  }
)();
```

## prints {"mode":"minify"}: code

```
function make(){console.log("made");return 3}function show(x){console.log(x)}var value=[make()];show(value);var unset;(function(x){console.log([x])})(unset);(function(){function twice(x){console.log(x,x)}var inner;twice(inner)})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
!function(x){console.log(x)}([(console.log("made"),3)]),console.log([void 0]),console.log(void 0,void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(){return console.log("made"),3}function show(x){console.log(x)}var value=[make()],unset;show(value),console.log([unset]),console.log(void 0,void 0);
```

## prints {"mode":"copy"}: code

```
function make() {
	console.log("made");
	return 3;
}
function show(x) {
	console.log(x);
}
var value = [make()];
show(value);
var unset;
(function (x) {
	console.log([x]);
})(unset);
(function () {
	function twice(x) {
		console.log(x, x);
	}
	var inner;
	twice(inner);
})();

```

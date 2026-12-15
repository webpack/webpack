## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,149|78,149|76,78]// var[150,153] name[154,157] =[158,159] [[160,161] ][161,162] ;[162,163] function[164,172] name[173,177] ([177,178] name[178,179] )[179,180] {[181,182] name[184,187] .[187,188] name[188,192] ([192,193] name[193,194] )[194,195] ;[195,196] return[198,204] name[205,206] ;[206,207] }[208,209] function[210,218] name[219,222] ([222,223] )[223,224] {[225,226] ([228,229] function[229,237] ([238,239] name[239,240] )[240,241] {[242,243] name[246,247] ([247,248] )[248,249] ;[249,250] }[252,253] )[253,254] ([254,255] function[255,263] ([264,265] )[265,266] {[267,268] name[271,275] ([275,276] string[276,284|277,283]="called" )[284,285] ;[285,286] }[288,289] )[289,290] ;[290,291] name[293,297] ([297,298] string[298,305|299,304]="after" )[305,306] ;[306,307] }[308,309] name[310,313] ([313,314] )[314,315] ;[315,316] name[317,320] ([320,321] )[321,322] ;[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[336,339] .[339,340] name[340,344] ([344,345] )[345,346] )[346,347] ;[347,348] end=349
```

## parses: tree

```
Program[0,349] sourceType="module"
  body[0]: VariableDeclaration[150,163] kind="var"
    declarations: VariableDeclarator[154,162]
      id: Identifier[154,157] name="log"
      init: ArrayExpression[160,162]
  body[1]: FunctionDeclaration[164,209]
    id: Identifier[173,177] name="show"
    params: Identifier[178,179] name="x"
    body: BlockStatement[181,209]
      body[0]: ExpressionStatement[184,196]
        expression: CallExpression[184,195]
          callee: MemberExpression[184,192]
            object: Identifier[184,187] name="log"
            property: Identifier[188,192] name="push"
          arguments: Identifier[193,194] name="x"
      body[1]: ReturnStatement[198,207]
        argument: Identifier[205,206] name="x"
  body[2]: FunctionDeclaration[210,309]
    id: Identifier[219,222] name="run"
    body: BlockStatement[225,309]
      body[0]: ExpressionStatement[228,291]
        expression: CallExpression[228,290]
          callee: FunctionExpression[229,253]
            params: Identifier[239,240] name="f"
            body: BlockStatement[242,253]
              body: ExpressionStatement[246,250]
                expression: CallExpression[246,249]
                  callee: Identifier[246,247] name="f"
          arguments: FunctionExpression[255,289]
            body: BlockStatement[267,289]
              body: ExpressionStatement[271,286]
                expression: CallExpression[271,285]
                  callee: Identifier[271,275] name="show"
                  arguments: Literal[276,284] value="called" raw="\"called\""
      body[1]: ExpressionStatement[293,307]
        expression: CallExpression[293,306]
          callee: Identifier[293,297] name="show"
          arguments: Literal[298,305] value="after" raw="\"after\""
  body[3]: ExpressionStatement[310,316]
    expression: CallExpression[310,315]
      callee: Identifier[310,313] name="run"
  body[4]: ExpressionStatement[317,323]
    expression: CallExpression[317,322]
      callee: Identifier[317,320] name="run"
  body[5]: ExpressionStatement[324,348]
    expression: CallExpression[324,347]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments: CallExpression[336,346]
        callee: MemberExpression[336,344]
          object: Identifier[336,339] name="log"
          property: Identifier[340,344] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function show(x) {
  log.push(x);
  return x;
}
function run() {
  (
    function(f) {
      f();
    }
  )(
    function() {
      show("called");
    }
  );
  show("after");
}
run();
run();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function show(x){log.push(x);return x}function run(){(function(f){f()})(function(){show("called")});show("after")}run();run();console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function show(x){return log.push(x),x}function run(){(function(f){f()})(function(){show("called")});show("after")}run();run(),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function show(x){return log.push(x),x}function run(){(function(f){f()})(function(){show("called")});show("after")}run();run(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A call printing as its one statement keeps the call where that statement
// opens with the function passed to it, which would print parenthesized.
var log = [];
function show(x) {
	log.push(x);
	return x;
}
function run() {
	(function (f) {
		f();
	})(function () {
		show("called");
	});
	show("after");
}
run();
run();
console.log(log.join());

```

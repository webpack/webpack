## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,17] .[17,18] name[18,21] ;[21,22] function[23,31] name[32,35] ([35,36] name[36,43] )[43,44] {[45,46] name[48,55] ([55,56] )[56,57] ;[57,58] name[60,63] ([63,64] string[64,71|65,70]="after" )[71,72] ;[72,73] }[74,75] name[76,79] ([79,80] function[80,88] ([89,90] )[90,91] {[92,93] return[95,101] ([102,103] function[103,111] ([112,113] name[113,115] )[115,116] {[117,118] name[121,123] ([123,124] )[124,125] ;[125,126] }[128,129] )[129,130] ([130,131] function[131,139] ([140,141] )[141,142] {[143,144] return[147,153] num[154,155] ;[155,156] }[158,159] )[159,160] ;[160,161] }[162,163] )[163,164] ;[164,165] function[166,174] name[175,179] ([179,180] name[180,181] )[181,182] {[183,184] name[186,187] ([187,188] )[188,189] ;[189,190] }[191,192] try[193,196] {[197,198] name[200,204] ([204,205] function[205,213] ([214,215] )[215,216] {[217,218] return[221,227] ([228,229] function[229,237] ([238,239] name[239,241] )[241,242] {[243,244] name[248,250] ([250,251] )[251,252] ;[252,253] }[256,257] )[257,258] ([258,259] function[259,267] ([268,269] )[269,270] {[271,272] throw[276,281] string[282,290|283,289]="thrown" ;[290,291] }[294,295] )[295,296] ;[296,297] }[299,300] )[300,301] ;[301,302] }[303,304] catch[305,310] ([311,312] name[312,313] )[313,314] {[315,316] name[318,321] ([321,322] string[322,330|323,329]="caught" ,[330,331] name[332,333] )[333,334] ;[334,335] }[336,337] end=338
```

## parses: tree

```
Program[0,338] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,7] name="log"
      init: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
  body[1]: FunctionDeclaration[23,75]
    id: Identifier[32,35] name="run"
    params: Identifier[36,43] name="factory"
    body: BlockStatement[45,75]
      body[0]: ExpressionStatement[48,58]
        expression: CallExpression[48,57]
          callee: Identifier[48,55] name="factory"
      body[1]: ExpressionStatement[60,73]
        expression: CallExpression[60,72]
          callee: Identifier[60,63] name="log"
          arguments: Literal[64,71] value="after" raw="\"after\""
  body[2]: ExpressionStatement[76,165]
    expression: CallExpression[76,164]
      callee: Identifier[76,79] name="run"
      arguments: FunctionExpression[80,163]
        body: BlockStatement[92,163]
          body: ReturnStatement[95,161]
            argument: CallExpression[102,160]
              callee: FunctionExpression[103,129]
                params: Identifier[113,115] name="fn"
                body: BlockStatement[117,129]
                  body: ExpressionStatement[121,126]
                    expression: CallExpression[121,125]
                      callee: Identifier[121,123] name="fn"
              arguments: FunctionExpression[131,159]
                body: BlockStatement[143,159]
                  body: ReturnStatement[147,156]
                    argument: Literal[154,155] value=1 raw="1"
  body[3]: FunctionDeclaration[166,192]
    id: Identifier[175,179] name="call"
    params: Identifier[180,181] name="f"
    body: BlockStatement[183,192]
      body: ExpressionStatement[186,190]
        expression: CallExpression[186,189]
          callee: Identifier[186,187] name="f"
  body[4]: TryStatement[193,337]
    block: BlockStatement[197,304]
      body: ExpressionStatement[200,302]
        expression: CallExpression[200,301]
          callee: Identifier[200,204] name="call"
          arguments: FunctionExpression[205,300]
            body: BlockStatement[217,300]
              body: ReturnStatement[221,297]
                argument: CallExpression[228,296]
                  callee: FunctionExpression[229,257]
                    params: Identifier[239,241] name="fn"
                    body: BlockStatement[243,257]
                      body: ExpressionStatement[248,253]
                        expression: CallExpression[248,252]
                          callee: Identifier[248,250] name="fn"
                  arguments: FunctionExpression[259,295]
                    body: BlockStatement[271,295]
                      body: ThrowStatement[276,291]
                        argument: Literal[282,290] value="thrown" raw="\"thrown\""
    handler: CatchClause[305,337]
      param: Identifier[312,313] name="e"
      body: BlockStatement[315,337]
        body: ExpressionStatement[318,335]
          expression: CallExpression[318,334]
            callee: Identifier[318,321] name="log"
            arguments[0]: Literal[322,330] value="caught" raw="\"caught\""
            arguments[1]: Identifier[332,333] name="e"
```

## prints {"mode":"beautify"}: code

```
var log = console.log;
function run(factory) {
  factory();
  log("after");
}
run(
  function() {
    return function(fn) {
      fn();
    }(
      function() {
        return 1;
      }
    );
  }
);
function call(f) {
  f();
}
try {
  call(
    function() {
      return function(fn) {
        fn();
      }(
        function() {
          throw "thrown";
        }
      );
    }
  );
} catch (e) {
  log("caught", e);
}
```

## prints {"mode":"minify"}: code

```
var log=console.log;function run(factory){factory();log("after")}run(function(){return function(fn){fn()}(function(){return 1})});function call(f){f()}try{call(function(){return function(fn){fn()}(function(){throw"thrown"})})}catch(e){log("caught",e)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=console.log;log("after");try{throw"thrown"}catch(e){log("caught",e)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=console.log;function run(factory){factory(),log("after")}run(function(){});function call(f){f()}try{call(function(){throw"thrown"})}catch(e){log("caught",e)}
```

## prints {"mode":"copy"}: code

```
var log = console.log;
function run(factory) {
	factory();
	log("after");
}
run(function () {
	return (function (fn) {
		fn();
	})(function () {
		return 1;
	});
});
function call(f) {
	f();
}
try {
	call(function () {
		return (function (fn) {
			fn();
		})(function () {
			throw "thrown";
		});
	});
} catch (e) {
	log("caught", e);
}

```

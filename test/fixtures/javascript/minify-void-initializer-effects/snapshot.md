## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] num[15,16] ;[16,17] ([18,19] function[19,27] ([27,28] name[28,29] )[29,30] {[31,32] var[34,37] name[38,39] =[40,41] function[42,50] ([50,51] )[51,52] {[53,54] this[57,61] ;[61,62] name[65,66] ++/--[66,68] &&[69,71] name[72,73] ([73,74] )[74,75] ;[75,76] }[78,79] ([79,80] )[80,81] ;[81,82] function[84,92] name[93,94] ([94,95] )[95,96] {[97,98] name[101,102] &&[103,105] name[106,107] ++/--[107,109] ;[109,110] }[112,113] name[115,116] ([116,117] name[117,118] =[119,120] num[121,122] )[122,123] ;[123,124] }[125,126] )[126,127] ([127,128] )[128,129] ;[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,16]
      id: Identifier[11,12] name="c"
      init: Literal[15,16] value=0 raw="0"
  body[1]: ExpressionStatement[18,130]
    expression: CallExpression[18,129]
      callee: FunctionExpression[19,126]
        params: Identifier[28,29] name="a"
        body: BlockStatement[31,126]
          body[0]: VariableDeclaration[34,82] kind="var"
            declarations: VariableDeclarator[38,81]
              id: Identifier[38,39] name="b"
              init: CallExpression[42,81]
                callee: FunctionExpression[42,79]
                  body: BlockStatement[53,79]
                    body[0]: ExpressionStatement[57,62]
                      expression: ThisExpression[57,61]
                    body[1]: ExpressionStatement[65,76]
                      expression: LogicalExpression[65,75] operator="&&"
                        left: UpdateExpression[65,68] operator="--"
                          argument: Identifier[65,66] name="n"
                        right: CallExpression[72,75]
                          callee: Identifier[72,73] name="h"
          body[1]: FunctionDeclaration[84,113]
            id: Identifier[93,94] name="h"
            body: BlockStatement[97,113]
              body: ExpressionStatement[101,110]
                expression: LogicalExpression[101,109] operator="&&"
                  left: Identifier[101,102] name="b"
                  right: UpdateExpression[106,109] operator="++"
                    argument: Identifier[106,107] name="c"
          body[2]: ExpressionStatement[115,124]
            expression: CallExpression[115,123]
              callee: Identifier[115,116] name="h"
              arguments: AssignmentExpression[117,122] operator="="
                left: Identifier[117,118] name="b"
                right: Literal[121,122] value=1 raw="1"
  body[2]: ExpressionStatement[131,146]
    expression: CallExpression[131,145]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: Identifier[143,144] name="c"
```

## prints {"mode":"beautify"}: code

```
var n = 1, c = 0;
(
  function (a) {
    var b =
      function () {
        this;
        n-- && h();
      }();
    function h() {
      b && c++;
    }
    h(b = 1);
  }
)();
console.log(c);
```

## prints {"mode":"minify"}: code

```
var n=1,c=0;(function(a){var b=function(){this;n--&&h()}();function h(){b&&c++}h(b=1)})();console.log(c);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"reduce_vars":true},"mangle":false}: code

```
var n=1,c=0;!function(){var b;n--&&h();function h(){b&&c++}h(b=1)}();console.log(c);
```

## prints {"mode":"copy"}: code

```
var n = 1, c = 0;
(function(a) {
	var b = function() {
		this;
		n-- && h();
	}();
	function h() {
		b && c++;
	}
	h(b = 1);
})();
console.log(c);

```

## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] ([13,14] function[14,22] ([23,24] )[24,25] {[26,27] function[29,37] name[38,44] ([44,45] )[45,46] {[47,48] comment[51,73|53,73|51,53]// }[75,76] name[78,84] .[84,85] name[85,94] .[94,95] name[95,105] =[106,107] function[108,116] ([117,118] )[118,119] {[120,121] }[121,122] ;[122,123] }[124,125] )[125,126] ([126,127] )[127,128] ;[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,148] )[148,149] ;[149,150] ([152,153] function[153,161] ([162,163] )[163,164] {[165,166] var[168,171] name[172,180] =[181,182] {[183,184] name[185,190] :[190,191] num[192,193] }[194,195] ;[195,196] function[198,206] name[207,223] ([223,224] )[224,225] {[226,227] return[230,236] name[237,245] ;[245,246] }[248,249] name[251,267] .[267,268] name[268,277] .[277,278] name[278,288] =[289,290] name[291,298] .[298,299] name[299,302] ([302,303] string[303,308|304,307]="rhs" )[308,309] ;[309,310] }[311,312] )[312,313] ([313,314] )[314,315] ;[315,316] end=317
```

## parses: tree

```
Program[0,317] sourceType="module"
  body[0]: VariableDeclaration[0,129] kind="var"
    declarations: VariableDeclarator[4,128]
      id: Identifier[4,10] name="result"
      init: CallExpression[13,128]
        callee: FunctionExpression[14,125]
          body: BlockStatement[26,125]
            body[0]: FunctionDeclaration[29,76]
              id: Identifier[38,44] name="Unused"
              body: BlockStatement[47,76]
            body[1]: ExpressionStatement[78,123]
              expression: AssignmentExpression[78,122] operator="="
                left: MemberExpression[78,105]
                  object: MemberExpression[78,94]
                    object: Identifier[78,84] name="Unused"
                    property: Identifier[85,94] name="prototype"
                  property: Identifier[95,105] name="disposable"
                right: FunctionExpression[108,122]
                  body: BlockStatement[120,122]
  body[1]: ExpressionStatement[130,150]
    expression: CallExpression[130,149]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: Identifier[142,148] name="result"
  body[2]: ExpressionStatement[152,316]
    expression: CallExpression[152,315]
      callee: FunctionExpression[153,312]
        body: BlockStatement[165,312]
          body[0]: VariableDeclaration[168,196] kind="var"
            declarations: VariableDeclarator[172,195]
              id: Identifier[172,180] name="captured"
              init: ObjectExpression[183,195]
                properties: Property[185,193] kind="init"
                  key: Identifier[185,190] name="value"
                  value: Literal[192,193] value=1 raw="1"
          body[1]: FunctionDeclaration[198,249]
            id: Identifier[207,223] name="UnusedWithEffect"
            body: BlockStatement[226,249]
              body: ReturnStatement[230,246]
                argument: Identifier[237,245] name="captured"
          body[2]: ExpressionStatement[251,310]
            expression: AssignmentExpression[251,309] operator="="
              left: MemberExpression[251,288]
                object: MemberExpression[251,277]
                  object: Identifier[251,267] name="UnusedWithEffect"
                  property: Identifier[268,277] name="prototype"
                property: Identifier[278,288] name="disposable"
              right: CallExpression[291,309]
                callee: MemberExpression[291,302]
                  object: Identifier[291,298] name="console"
                  property: Identifier[299,302] name="log"
                arguments: Literal[303,308] value="rhs" raw="\"rhs\""
```

## prints {"mode":"beautify"}: code

```
var result =
  function () {
    function Unused() {}
    Unused.prototype.disposable = function () {};
  }();
console.log(result);

(
  function () {
    var captured = { value: 1 };
    function UnusedWithEffect() {
      return captured;
    }
    UnusedWithEffect.prototype.disposable = console.log("rhs");
  }
)();
```

## prints {"mode":"minify"}: code

```
var result=function(){function Unused(){}Unused.prototype.disposable=function(){}}();console.log(result);(function(){var captured={value:1};function UnusedWithEffect(){return captured}UnusedWithEffect.prototype.disposable=console.log("rhs")})();
```

## prints {"compress":{},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
var result=void 0;console.log(result),console.log("rhs");
```

## prints {"compress":{"pristineGlobals":false},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
var result=function(){(function(){}).prototype.disposable=function(){}}();console.log(result),function(){var captured={value:1};(function(){return captured}).prototype.disposable=console.log("rhs")}();
```

## prints {"compress":{},"mangle":false,"module":false,"sourceType":"script","mode":"minify","format":{"comments":"all"}}: code

```
var result=function(){function Unused(){
// constructor details
}Unused.prototype.disposable=function(){}}();console.log(result),console.log("rhs");
```

## prints {"mode":"copy"}: code

```
var result = (function () {
	function Unused() {
		// constructor details
	}
	Unused.prototype.disposable = function () {};
})();
console.log(result);

(function () {
	var captured = { value: 1 };
	function UnusedWithEffect() {
		return captured;
	}
	UnusedWithEffect.prototype.disposable = console.log("rhs");
})();

```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false,"module":false}: code

```
var result=function(){(function(){}).prototype.disposable=function(){}}();console.log(result),function(){var captured={value:1};(function(){return captured}).prototype.disposable=console.log("rhs")}();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"comments":"all"}}: code

```
var result=function(){function Unused(){
// constructor details
}Unused.prototype.disposable=function(){}}();console.log(result),console.log("rhs");
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
var result=void 0;console.log(result),console.log("rhs");
```

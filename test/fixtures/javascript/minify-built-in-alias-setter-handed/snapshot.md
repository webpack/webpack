## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] var[31,34] name[35,38] =[39,40] [[41,42] ][42,43] ;[43,44] var[46,49] name[50,54] =[55,56] function[57,65] ([66,67] name[67,72] )[72,73] {[74,75] name[78,81] .[81,82] name[82,86] ([86,87] name[87,92] )[92,93] ;[93,94] }[96,97] ;[97,98] comment[101,159|103,159|101,103]// name[161,164] name[165,170] ;[170,171] name[173,178] =[179,180] name[181,189] .[189,190] name[190,199] ;[199,200] const[202,207] name[208,213] =[214,215] name[216,221] ;[221,222] name[224,229] .[229,230] name[230,246] ([246,247] string[247,259|248,258]="minifyMark" ,[259,260] name[261,265] )[265,266] ;[266,267] function[269,277] name[278,287] ([287,288] )[288,289] {[290,291] }[291,292] name[294,303] .[303,304] name[304,314] =[315,316] string[317,322|318,321]="set" ;[322,323] delete[325,331] name[332,340] .[340,341] name[341,350] .[350,351] name[351,361] ;[361,362] name[365,372] .[372,373] name[373,376] ([376,377] name[377,380] .[380,381] name[381,385] ([385,386] string[386,389|387,388]=" " )[389,390] )[390,391] ;[391,392] }[393,394] )[394,395] ([395,396] )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body: ExpressionStatement[0,398]
    expression: CallExpression[0,397]
      callee: FunctionExpression[1,394]
        body: BlockStatement[13,394]
          body[0]: ExpressionStatement[16,29] directive="use strict"
            expression: Literal[16,28] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[31,44] kind="var"
            declarations: VariableDeclarator[35,43]
              id: Identifier[35,38] name="log"
              init: ArrayExpression[41,43]
          body[2]: VariableDeclaration[46,98] kind="var"
            declarations: VariableDeclarator[50,97]
              id: Identifier[50,54] name="seen"
              init: FunctionExpression[57,97]
                params: Identifier[67,72] name="value"
                body: BlockStatement[74,97]
                  body: ExpressionStatement[78,94]
                    expression: CallExpression[78,93]
                      callee: MemberExpression[78,86]
                        object: Identifier[78,81] name="log"
                        property: Identifier[82,86] name="push"
                      arguments: Identifier[87,92] name="value"
          body[3]: VariableDeclaration[161,171] kind="let"
            declarations: VariableDeclarator[165,170]
              id: Identifier[165,170] name="proto"
          body[4]: ExpressionStatement[173,200]
            expression: AssignmentExpression[173,199] operator="="
              left: Identifier[173,178] name="proto"
              right: MemberExpression[181,199]
                object: Identifier[181,189] name="Function"
                property: Identifier[190,199] name="prototype"
          body[5]: VariableDeclaration[202,222] kind="const"
            declarations: VariableDeclarator[208,221]
              id: Identifier[208,213] name="again"
              init: Identifier[216,221] name="proto"
          body[6]: ExpressionStatement[224,267]
            expression: CallExpression[224,266]
              callee: MemberExpression[224,246]
                object: Identifier[224,229] name="again"
                property: Identifier[230,246] name="__defineSetter__"
              arguments[0]: Literal[247,259] value="minifyMark" raw="\"minifyMark\""
              arguments[1]: Identifier[261,265] name="seen"
          body[7]: FunctionDeclaration[269,292]
            id: Identifier[278,287] name="Component"
            body: BlockStatement[290,292]
          body[8]: ExpressionStatement[294,323]
            expression: AssignmentExpression[294,322] operator="="
              left: MemberExpression[294,314]
                object: Identifier[294,303] name="Component"
                property: Identifier[304,314] name="minifyMark"
              right: Literal[317,322] value="set" raw="\"set\""
          body[9]: ExpressionStatement[325,362]
            expression: UnaryExpression[325,361] prefix operator="delete"
              argument: MemberExpression[332,361]
                object: MemberExpression[332,350]
                  object: Identifier[332,340] name="Function"
                  property: Identifier[341,350] name="prototype"
                property: Identifier[351,361] name="minifyMark"
          body[10]: ExpressionStatement[365,392]
            expression: CallExpression[365,391]
              callee: MemberExpression[365,376]
                object: Identifier[365,372] name="console"
                property: Identifier[373,376] name="log"
              arguments: CallExpression[377,390]
                callee: MemberExpression[377,385]
                  object: Identifier[377,380] name="log"
                  property: Identifier[381,385] name="join"
                arguments: Literal[386,389] value=" " raw="\" \""
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    "use strict";
    var log = [];
    var seen = function (value) {
      log.push(value);
    };
    let proto;
    proto = Function.prototype;
    const again = proto;
    again.__defineSetter__("minifyMark", seen);
    function Component() {}
    Component.minifyMark = "set";
    delete Function.prototype.minifyMark;

    console.log(log.join(" "));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";var log=[];var seen=function(value){log.push(value)};let proto;proto=Function.prototype;const again=proto;again.__defineSetter__("minifyMark",seen);function Component(){}Component.minifyMark="set";delete Function.prototype.minifyMark;console.log(log.join(" "))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";var log=[];let proto;(proto=Function.prototype).__defineSetter__("minifyMark",function(value){log.push(value)}),function(){}.minifyMark="set",delete Function.prototype.minifyMark,console.log(log.join(" "))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";var n=[];let t;(t=Function.prototype).__defineSetter__("minifyMark",function(t){n.push(t)}),function(){}.minifyMark="set",delete Function.prototype.minifyMark,console.log(n.join(" "))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A local holding `Function.prototype` handed to another.
	let proto;
	proto = Function.prototype;
	const again = proto;
	again.__defineSetter__("minifyMark", seen);
	function Component() {}
	Component.minifyMark = "set";
	delete Function.prototype.minifyMark;

	console.log(log.join(" "));
})();

```

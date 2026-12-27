## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] var[31,34] name[35,38] =[39,40] [[41,42] ][42,43] ;[43,44] var[46,49] name[50,54] =[55,56] function[57,65] ([66,67] name[67,72] )[72,73] {[74,75] name[78,81] .[81,82] name[82,86] ([86,87] name[87,92] )[92,93] ;[93,94] }[96,97] ;[97,98] comment[101,172|103,172|101,103]// const[174,179] name[180,184] =[185,186] name[187,197] ;[197,198] name[200,204] .[204,205] name[205,211] .[211,212] name[212,226] ([226,227] name[227,231] .[231,232] name[232,240] .[240,241] name[241,250] ,[250,251] string[252,264|253,263]="minifyName" ,[264,265] {[266,267] name[270,273] :[273,274] name[275,279] ,[279,280] name[283,295] :[295,296] true[297,301] }[303,304] )[304,305] ;[305,306] function[308,316] name[317,326] ([326,327] )[327,328] {[329,330] }[330,331] name[333,342] .[342,343] name[343,353] =[354,355] string[356,361|357,360]="set" ;[361,362] delete[364,370] name[371,379] .[379,380] name[380,389] .[389,390] name[390,400] ;[400,401] name[404,411] .[411,412] name[412,415] ([415,416] name[416,419] .[419,420] name[420,424] ([424,425] string[425,428|426,427]=" " )[428,429] )[429,430] ;[430,431] }[432,433] )[433,434] ([434,435] )[435,436] ;[436,437] end=438
```

## parses: tree

```
Program[0,438] sourceType="module"
  body: ExpressionStatement[0,437]
    expression: CallExpression[0,436]
      callee: FunctionExpression[1,433]
        body: BlockStatement[13,433]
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
          body[3]: VariableDeclaration[174,198] kind="const"
            declarations: VariableDeclarator[180,197]
              id: Identifier[180,184] name="root"
              init: Identifier[187,197] name="globalThis"
          body[4]: ExpressionStatement[200,306]
            expression: CallExpression[200,305]
              callee: MemberExpression[200,226]
                object: MemberExpression[200,211]
                  object: Identifier[200,204] name="root"
                  property: Identifier[205,211] name="Object"
                property: Identifier[212,226] name="defineProperty"
              arguments[0]: MemberExpression[227,250]
                object: MemberExpression[227,240]
                  object: Identifier[227,231] name="root"
                  property: Identifier[232,240] name="Function"
                property: Identifier[241,250] name="prototype"
              arguments[1]: Literal[252,264] value="minifyName" raw="\"minifyName\""
              arguments[2]: ObjectExpression[266,304]
                properties[0]: Property[270,279] kind="init"
                  key: Identifier[270,273] name="set"
                  value: Identifier[275,279] name="seen"
                properties[1]: Property[283,301] kind="init"
                  key: Identifier[283,295] name="configurable"
                  value: Literal[297,301] value=true raw="true"
          body[5]: FunctionDeclaration[308,331]
            id: Identifier[317,326] name="Component"
            body: BlockStatement[329,331]
          body[6]: ExpressionStatement[333,362]
            expression: AssignmentExpression[333,361] operator="="
              left: MemberExpression[333,353]
                object: Identifier[333,342] name="Component"
                property: Identifier[343,353] name="minifyName"
              right: Literal[356,361] value="set" raw="\"set\""
          body[7]: ExpressionStatement[364,401]
            expression: UnaryExpression[364,400] prefix operator="delete"
              argument: MemberExpression[371,400]
                object: MemberExpression[371,389]
                  object: Identifier[371,379] name="Function"
                  property: Identifier[380,389] name="prototype"
                property: Identifier[390,400] name="minifyName"
          body[8]: ExpressionStatement[404,431]
            expression: CallExpression[404,430]
              callee: MemberExpression[404,415]
                object: Identifier[404,411] name="console"
                property: Identifier[412,415] name="log"
              arguments: CallExpression[416,429]
                callee: MemberExpression[416,424]
                  object: Identifier[416,419] name="log"
                  property: Identifier[420,424] name="join"
                arguments: Literal[425,428] value=" " raw="\" \""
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
    const root = globalThis;
    root.Object.defineProperty(
      root.Function.prototype,
      "minifyName",
      {
        set: seen,
        configurable: true,
      }
    );
    function Component() {}
    Component.minifyName = "set";
    delete Function.prototype.minifyName;

    console.log(log.join(" "));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";var log=[];var seen=function(value){log.push(value)};const root=globalThis;root.Object.defineProperty(root.Function.prototype,"minifyName",{set:seen,configurable:true});function Component(){}Component.minifyName="set";delete Function.prototype.minifyName;console.log(log.join(" "))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";var log=[];let root=globalThis;root.Object.defineProperty(root.Function.prototype,"minifyName",{set:function(value){log.push(value)},configurable:!0}),function(){}.minifyName="set",delete Function.prototype.minifyName,console.log(log.join(" "))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";var e=[];let n=globalThis;n.Object.defineProperty(n.Function.prototype,"minifyName",{set:function(n){e.push(n)},configurable:!0}),function(){}.minifyName="set",delete Function.prototype.minifyName,console.log(e.join(" "))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A setter given through members of a local holding the global object.
	const root = globalThis;
	root.Object.defineProperty(root.Function.prototype, "minifyName", {
		set: seen,
		configurable: true
	});
	function Component() {}
	Component.minifyName = "set";
	delete Function.prototype.minifyName;

	console.log(log.join(" "));
})();

```

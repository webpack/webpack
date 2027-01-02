## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] var[31,34] name[35,38] =[39,40] [[41,42] ][42,43] ;[43,44] var[46,49] name[50,54] =[55,56] function[57,65] ([66,67] name[67,72] )[72,73] {[74,75] name[78,81] .[81,82] name[82,86] ([86,87] name[87,92] )[92,93] ;[93,94] }[96,97] ;[97,98] comment[101,164|103,164|101,103]// const[166,171] name[172,185] =[186,187] name[188,196] .[196,197] name[197,206] ;[206,207] name[209,215] .[215,216] name[216,230] ([230,231] name[231,244] ,[244,245] string[246,259|247,258]="minifyLabel" ,[259,260] {[261,262] name[265,268] :[268,269] name[270,274] ,[274,275] name[278,290] :[290,291] true[292,296] }[298,299] )[299,300] ;[300,301] function[303,311] name[312,321] ([321,322] )[322,323] {[324,325] }[325,326] name[328,337] .[337,338] name[338,349] =[350,351] string[352,357|353,356]="set" ;[357,358] delete[360,366] name[367,380] .[380,381] name[381,392] ;[392,393] name[396,403] .[403,404] name[404,407] ([407,408] name[408,411] .[411,412] name[412,416] ([416,417] string[417,420|418,419]=" " )[420,421] )[421,422] ;[422,423] }[424,425] )[425,426] ([426,427] )[427,428] ;[428,429] end=430
```

## parses: tree

```
Program[0,430] sourceType="module"
  body: ExpressionStatement[0,429]
    expression: CallExpression[0,428]
      callee: FunctionExpression[1,425]
        body: BlockStatement[13,425]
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
          body[3]: VariableDeclaration[166,207] kind="const"
            declarations: VariableDeclarator[172,206]
              id: Identifier[172,185] name="functionProto"
              init: MemberExpression[188,206]
                object: Identifier[188,196] name="Function"
                property: Identifier[197,206] name="prototype"
          body[4]: ExpressionStatement[209,301]
            expression: CallExpression[209,300]
              callee: MemberExpression[209,230]
                object: Identifier[209,215] name="Object"
                property: Identifier[216,230] name="defineProperty"
              arguments[0]: Identifier[231,244] name="functionProto"
              arguments[1]: Literal[246,259] value="minifyLabel" raw="\"minifyLabel\""
              arguments[2]: ObjectExpression[261,299]
                properties[0]: Property[265,274] kind="init"
                  key: Identifier[265,268] name="set"
                  value: Identifier[270,274] name="seen"
                properties[1]: Property[278,296] kind="init"
                  key: Identifier[278,290] name="configurable"
                  value: Literal[292,296] value=true raw="true"
          body[5]: FunctionDeclaration[303,326]
            id: Identifier[312,321] name="Component"
            body: BlockStatement[324,326]
          body[6]: ExpressionStatement[328,358]
            expression: AssignmentExpression[328,357] operator="="
              left: MemberExpression[328,349]
                object: Identifier[328,337] name="Component"
                property: Identifier[338,349] name="minifyLabel"
              right: Literal[352,357] value="set" raw="\"set\""
          body[7]: ExpressionStatement[360,393]
            expression: UnaryExpression[360,392] prefix operator="delete"
              argument: MemberExpression[367,392]
                object: Identifier[367,380] name="functionProto"
                property: Identifier[381,392] name="minifyLabel"
          body[8]: ExpressionStatement[396,423]
            expression: CallExpression[396,422]
              callee: MemberExpression[396,407]
                object: Identifier[396,403] name="console"
                property: Identifier[404,407] name="log"
              arguments: CallExpression[408,421]
                callee: MemberExpression[408,416]
                  object: Identifier[408,411] name="log"
                  property: Identifier[412,416] name="join"
                arguments: Literal[417,420] value=" " raw="\" \""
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
    const functionProto = Function.prototype;
    Object.defineProperty(
      functionProto,
      "minifyLabel",
      {
        set: seen,
        configurable: true,
      }
    );
    function Component() {}
    Component.minifyLabel = "set";
    delete functionProto.minifyLabel;

    console.log(log.join(" "));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";var log=[];var seen=function(value){log.push(value)};const functionProto=Function.prototype;Object.defineProperty(functionProto,"minifyLabel",{set:seen,configurable:true});function Component(){}Component.minifyLabel="set";delete functionProto.minifyLabel;console.log(log.join(" "))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";var log=[];let functionProto=Function.prototype;Object.defineProperty(functionProto,"minifyLabel",{set:function(value){log.push(value)},configurable:!0}),function(){}.minifyLabel="set",delete functionProto.minifyLabel,console.log(log.join(" "))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";var e=[];let n=Function.prototype;Object.defineProperty(n,"minifyLabel",{set:function(n){e.push(n)},configurable:!0}),function(){}.minifyLabel="set",delete n.minifyLabel,console.log(e.join(" "))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A setter given through a local holding `Function.prototype`.
	const functionProto = Function.prototype;
	Object.defineProperty(functionProto, "minifyLabel", {
		set: seen,
		configurable: true
	});
	function Component() {}
	Component.minifyLabel = "set";
	delete functionProto.minifyLabel;

	console.log(log.join(" "));
})();

```

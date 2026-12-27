## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] var[31,34] name[35,38] =[39,40] [[41,42] ][42,43] ;[43,44] var[46,49] name[50,54] =[55,56] function[57,65] ([66,67] name[67,72] )[72,73] {[74,75] name[78,81] .[81,82] name[82,86] ([86,87] name[87,92] )[92,93] ;[93,94] }[96,97] ;[97,98] comment[101,152|103,152|101,103]// const[154,159] name[160,161] =[162,163] name[164,170] ;[170,171] name[173,174] .[174,175] name[175,189] ([189,190] name[190,198] .[198,199] name[199,208] ,[208,209] string[210,221|211,220]="minifyTag" ,[221,222] {[223,224] name[227,230] :[230,231] name[232,236] ,[236,237] name[240,252] :[252,253] true[254,258] }[260,261] )[261,262] ;[262,263] function[265,273] name[274,283] ([283,284] )[284,285] {[286,287] }[287,288] name[290,299] .[299,300] name[300,309] =[310,311] string[312,317|313,316]="set" ;[317,318] delete[320,326] name[327,335] .[335,336] name[336,345] .[345,346] name[346,355] ;[355,356] name[359,366] .[366,367] name[367,370] ([370,371] name[371,374] .[374,375] name[375,379] ([379,380] string[380,383|381,382]=" " )[383,384] )[384,385] ;[385,386] }[387,388] )[388,389] ([389,390] )[390,391] ;[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body: ExpressionStatement[0,392]
    expression: CallExpression[0,391]
      callee: FunctionExpression[1,388]
        body: BlockStatement[13,388]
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
          body[3]: VariableDeclaration[154,171] kind="const"
            declarations: VariableDeclarator[160,170]
              id: Identifier[160,161] name="O"
              init: Identifier[164,170] name="Object"
          body[4]: ExpressionStatement[173,263]
            expression: CallExpression[173,262]
              callee: MemberExpression[173,189]
                object: Identifier[173,174] name="O"
                property: Identifier[175,189] name="defineProperty"
              arguments[0]: MemberExpression[190,208]
                object: Identifier[190,198] name="Function"
                property: Identifier[199,208] name="prototype"
              arguments[1]: Literal[210,221] value="minifyTag" raw="\"minifyTag\""
              arguments[2]: ObjectExpression[223,261]
                properties[0]: Property[227,236] kind="init"
                  key: Identifier[227,230] name="set"
                  value: Identifier[232,236] name="seen"
                properties[1]: Property[240,258] kind="init"
                  key: Identifier[240,252] name="configurable"
                  value: Literal[254,258] value=true raw="true"
          body[5]: FunctionDeclaration[265,288]
            id: Identifier[274,283] name="Component"
            body: BlockStatement[286,288]
          body[6]: ExpressionStatement[290,318]
            expression: AssignmentExpression[290,317] operator="="
              left: MemberExpression[290,309]
                object: Identifier[290,299] name="Component"
                property: Identifier[300,309] name="minifyTag"
              right: Literal[312,317] value="set" raw="\"set\""
          body[7]: ExpressionStatement[320,356]
            expression: UnaryExpression[320,355] prefix operator="delete"
              argument: MemberExpression[327,355]
                object: MemberExpression[327,345]
                  object: Identifier[327,335] name="Function"
                  property: Identifier[336,345] name="prototype"
                property: Identifier[346,355] name="minifyTag"
          body[8]: ExpressionStatement[359,386]
            expression: CallExpression[359,385]
              callee: MemberExpression[359,370]
                object: Identifier[359,366] name="console"
                property: Identifier[367,370] name="log"
              arguments: CallExpression[371,384]
                callee: MemberExpression[371,379]
                  object: Identifier[371,374] name="log"
                  property: Identifier[375,379] name="join"
                arguments: Literal[380,383] value=" " raw="\" \""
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
    const O = Object;
    O.defineProperty(
      Function.prototype,
      "minifyTag",
      {
        set: seen,
        configurable: true,
      }
    );
    function Component() {}
    Component.minifyTag = "set";
    delete Function.prototype.minifyTag;

    console.log(log.join(" "));
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";var log=[];var seen=function(value){log.push(value)};const O=Object;O.defineProperty(Function.prototype,"minifyTag",{set:seen,configurable:true});function Component(){}Component.minifyTag="set";delete Function.prototype.minifyTag;console.log(log.join(" "))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";var log=[];Object.defineProperty(Function.prototype,"minifyTag",{set:function(value){log.push(value)},configurable:!0}),function(){}.minifyTag="set",delete Function.prototype.minifyTag,console.log(log.join(" "))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";var n=[];Object.defineProperty(Function.prototype,"minifyTag",{set:function(e){n.push(e)},configurable:!0}),function(){}.minifyTag="set",delete Function.prototype.minifyTag,console.log(n.join(" "))}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A setter given through a local holding `Object`.
	const O = Object;
	O.defineProperty(Function.prototype, "minifyTag", {
		set: seen,
		configurable: true
	});
	function Component() {}
	Component.minifyTag = "set";
	delete Function.prototype.minifyTag;

	console.log(log.join(" "));
})();

```

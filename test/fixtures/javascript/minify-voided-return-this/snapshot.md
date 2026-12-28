## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,39] .[39,40] name[40,43] ([43,44] ([47,48] function[48,56] ([57,58] )[58,59] {[60,61] return[65,71] void[72,76] name[77,84] .[84,85] name[85,88] ([88,89] this[89,93] )[93,94] ;[94,95] }[98,99] )[99,100] ([100,101] )[101,102] )[104,105] ;[105,106] name[108,115] .[115,116] name[116,119] ([119,120] ([123,124] function[124,132] ([133,134] )[134,135] {[136,137] return[141,147] void[148,152] name[153,160] .[160,161] name[161,164] ([164,165] typeof[165,171] name[172,175] )[175,176] ;[176,177] }[180,181] )[181,182] ([182,183] )[183,184] )[186,187] ;[187,188] }[189,190] name[191,194] .[194,195] name[195,199] ([199,200] {[200,201] name[202,205] :[205,206] num[207,208] }[209,210] )[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,190]
    id: Identifier[23,26] name="run"
    body: BlockStatement[29,190]
      body[0]: ExpressionStatement[32,106]
        expression: CallExpression[32,105]
          callee: MemberExpression[32,43]
            object: Identifier[32,39] name="console"
            property: Identifier[40,43] name="log"
          arguments: CallExpression[47,102]
            callee: FunctionExpression[48,99]
              body: BlockStatement[60,99]
                body: ReturnStatement[65,95]
                  argument: UnaryExpression[72,94] prefix operator="void"
                    argument: CallExpression[77,94]
                      callee: MemberExpression[77,88]
                        object: Identifier[77,84] name="console"
                        property: Identifier[85,88] name="log"
                      arguments: ThisExpression[89,93]
      body[1]: ExpressionStatement[108,188]
        expression: CallExpression[108,187]
          callee: MemberExpression[108,119]
            object: Identifier[108,115] name="console"
            property: Identifier[116,119] name="log"
          arguments: CallExpression[123,184]
            callee: FunctionExpression[124,181]
              body: BlockStatement[136,181]
                body: ReturnStatement[141,177]
                  argument: UnaryExpression[148,176] prefix operator="void"
                    argument: CallExpression[153,176]
                      callee: MemberExpression[153,164]
                        object: Identifier[153,160] name="console"
                        property: Identifier[161,164] name="log"
                      arguments: UnaryExpression[165,175] prefix operator="typeof"
                        argument: Identifier[172,175] name="run"
  body[2]: ExpressionStatement[191,212]
    expression: CallExpression[191,211]
      callee: MemberExpression[191,199]
        object: Identifier[191,194] name="run"
        property: Identifier[195,199] name="call"
      arguments: ObjectExpression[200,210]
        properties: Property[202,208] kind="init"
          key: Identifier[202,205] name="tag"
          value: Literal[207,208] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function run() {
  console.log(
    function () {
      return void console.log(this);
    }()
  );
  console.log(
    function () {
      return void console.log(typeof run);
    }()
  );
}
run.call({ tag: 1 });
```

## prints {"mode":"minify"}: code

```
"use strict";function run(){console.log(function(){return void console.log(this)}());console.log(function(){return void console.log(typeof run)}())}run.call({tag:1});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";function run(){console.log(function(){console.log(this)}()),console.log(void console.log(typeof run))}run.call({tag:1});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
"use strict";function run(){console.log(function(){console.log(this)}()),console.log(void console.log(typeof run))}run.call({tag:1});
```

## prints {"mode":"copy"}: code

```
"use strict";
function run() {
	console.log(
		(function () {
			return void console.log(this);
		})()
	);
	console.log(
		(function () {
			return void console.log(typeof run);
		})()
	);
}
run.call({ tag: 1 });

```

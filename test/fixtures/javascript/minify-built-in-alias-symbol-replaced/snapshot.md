## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] comment[31,85|33,85|31,33]// const[87,92] name[93,102] =[103,104] name[105,111] .[111,112] for[112,115] ;[115,116] name[118,124] .[124,125] for[125,128] =[129,130] function[131,139] ([140,141] )[141,142] {[143,144] return[147,153] string[154,160|155,159]="Math" ;[160,161] }[163,164] ;[164,165] const[167,172] name[173,176] =[177,178] name[179,185] .[185,186] for[186,189] ([189,190] string[190,198|191,197]="marker" )[198,199] ;[199,200] name[202,212] [[212,213] name[213,216] ][216,217] =[218,219] {[220,221] name[224,227] :[227,228] function[229,237] ([238,239] )[239,240] {[241,242] return[246,252] num[253,254] ;[254,255] }[258,259] }[261,262] ;[262,263] const[265,270] name[271,277] =[278,279] name[280,284] .[284,285] name[285,288] ([288,289] +/-[289,290] num[290,291] )[291,292] ;[292,293] name[295,301] .[301,302] for[302,305] =[306,307] name[308,317] ;[317,318] name[320,327] .[327,328] name[328,331] ([331,332] name[332,338] )[338,339] ;[339,340] }[341,342] )[342,343] ([343,344] )[344,345] ;[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body: ExpressionStatement[0,346]
    expression: CallExpression[0,345]
      callee: FunctionExpression[1,342]
        body: BlockStatement[13,342]
          body[0]: ExpressionStatement[16,29] directive="use strict"
            expression: Literal[16,28] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[87,116] kind="const"
            declarations: VariableDeclarator[93,115]
              id: Identifier[93,102] name="symbolFor"
              init: MemberExpression[105,115]
                object: Identifier[105,111] name="Symbol"
                property: Identifier[112,115] name="for"
          body[2]: ExpressionStatement[118,165]
            expression: AssignmentExpression[118,164] operator="="
              left: MemberExpression[118,128]
                object: Identifier[118,124] name="Symbol"
                property: Identifier[125,128] name="for"
              right: FunctionExpression[131,164]
                body: BlockStatement[143,164]
                  body: ReturnStatement[147,161]
                    argument: Literal[154,160] value="Math" raw="\"Math\""
          body[3]: VariableDeclaration[167,200] kind="const"
            declarations: VariableDeclarator[173,199]
              id: Identifier[173,176] name="key"
              init: CallExpression[179,199]
                callee: MemberExpression[179,189]
                  object: Identifier[179,185] name="Symbol"
                  property: Identifier[186,189] name="for"
                arguments: Literal[190,198] value="marker" raw="\"marker\""
          body[4]: ExpressionStatement[202,263]
            expression: AssignmentExpression[202,262] operator="="
              left: MemberExpression[202,217] computed
                object: Identifier[202,212] name="globalThis"
                property: Identifier[213,216] name="key"
              right: ObjectExpression[220,262]
                properties: Property[224,259] kind="init"
                  key: Identifier[224,227] name="abs"
                  value: FunctionExpression[229,259]
                    body: BlockStatement[241,259]
                      body: ReturnStatement[246,255]
                        argument: Literal[253,254] value=7 raw="7"
          body[5]: VariableDeclaration[265,293] kind="const"
            declarations: VariableDeclarator[271,292]
              id: Identifier[271,277] name="result"
              init: CallExpression[280,292]
                callee: MemberExpression[280,288]
                  object: Identifier[280,284] name="Math"
                  property: Identifier[285,288] name="abs"
                arguments: UnaryExpression[289,291] prefix operator="-"
                  argument: Literal[290,291] value=1 raw="1"
          body[6]: ExpressionStatement[295,318]
            expression: AssignmentExpression[295,317] operator="="
              left: MemberExpression[295,305]
                object: Identifier[295,301] name="Symbol"
                property: Identifier[302,305] name="for"
              right: Identifier[308,317] name="symbolFor"
          body[7]: ExpressionStatement[320,340]
            expression: CallExpression[320,339]
              callee: MemberExpression[320,331]
                object: Identifier[320,327] name="console"
                property: Identifier[328,331] name="log"
              arguments: Identifier[332,338] name="result"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    "use strict";
    const symbolFor = Symbol.for;
    Symbol.for = function () {
      return "Math";
    };
    const key = Symbol.for("marker");
    globalThis[key] = {
      abs: function () {
        return 7;
      },
    };
    const result = Math.abs(-1);
    Symbol.for = symbolFor;
    console.log(result);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";const symbolFor=Symbol.for;Symbol.for=function(){return"Math"};const key=Symbol.for("marker");globalThis[key]={abs:function(){return 7}};const result=Math.abs(-1);Symbol.for=symbolFor;console.log(result)})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";let symbolFor=Symbol.for;Symbol.for=function(){return"Math"};let key=Symbol.for("marker");globalThis[key]={abs:function(){return 7}};let result=Math.abs(-1);Symbol.for=symbolFor,console.log(result)}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";let o=Symbol.for;Symbol.for=function(){return"Math"};let n=Symbol.for("marker");globalThis[n]={abs:function(){return 7}};let t=Math.abs(-1);Symbol.for=o,console.log(t)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	// A replaced `Symbol.for` may name a built-in global.
	const symbolFor = Symbol.for;
	Symbol.for = function () {
		return "Math";
	};
	const key = Symbol.for("marker");
	globalThis[key] = {
		abs: function () {
			return 7;
		}
	};
	const result = Math.abs(-1);
	Symbol.for = symbolFor;
	console.log(result);
})();

```

## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] comment[14,89|16,89|14,16]// comment[90,165|92,165|90,92]// !/~[166,167] function[167,175] ([176,177] name[177,183] ,[183,184] name[185,190] )[190,191] {[192,193] if[195,197] ([198,199] name[199,205] )[205,206] return[207,213] ;[213,214] name[216,219] name[220,225] =[226,227] num[228,229] ;[229,230] function[232,240] name[241,245] ([245,246] )[246,247] {[248,249] return[252,258] name[259,264] ;[264,265] }[267,268] const[270,275] name[276,281] =[282,283] name[284,290] ([290,291] name[291,295] ([295,296] )[296,297] +/-[298,299] name[300,304] .[304,305] name[305,310] ([310,311] num[311,314] )[314,315] )[315,316] ;[316,317] name[319,326] .[326,327] name[327,330] ([330,331] name[331,336] ,[336,337] name[338,343] )[343,344] ;[344,345] }[346,347] ([347,348] )[348,349] ;[349,350] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[166,350]
    expression: UnaryExpression[166,349] prefix operator="!"
      argument: CallExpression[167,349]
        callee: FunctionExpression[167,347]
          params[0]: Identifier[177,183] name="unused"
          params[1]: Identifier[185,190] name="other"
          body: BlockStatement[192,347]
            body[0]: IfStatement[195,214]
              test: Identifier[199,205] name="unused"
              consequent: ReturnStatement[207,214]
            body[1]: VariableDeclaration[216,230] kind="let"
              declarations: VariableDeclarator[220,229]
                id: Identifier[220,225] name="value"
                init: Literal[228,229] value=1 raw="1"
            body[2]: FunctionDeclaration[232,268]
              id: Identifier[241,245] name="read"
              body: BlockStatement[248,268]
                body: ReturnStatement[252,265]
                  argument: Identifier[259,264] name="value"
            body[3]: VariableDeclaration[270,317] kind="const"
              declarations: VariableDeclarator[276,316]
                id: Identifier[276,281] name="shown"
                init: CallExpression[284,316]
                  callee: Identifier[284,290] name="String"
                  arguments: BinaryExpression[291,315] operator="+"
                    left: CallExpression[291,297]
                      callee: Identifier[291,295] name="read"
                    right: CallExpression[300,315]
                      callee: MemberExpression[300,310]
                        object: Identifier[300,304] name="Math"
                        property: Identifier[305,310] name="floor"
                      arguments: Literal[311,314] value=1.5 raw="1.5"
            body[4]: ExpressionStatement[319,345]
              expression: CallExpression[319,344]
                callee: MemberExpression[319,330]
                  object: Identifier[319,326] name="console"
                  property: Identifier[327,330] name="log"
                arguments[0]: Identifier[331,336] name="shown"
                arguments[1]: Identifier[338,343] name="shown"
```

## prints {"mode":"beautify"}: code

```
"use strict";
!function (unused, other) {
  if (unused) return;
  let value = 1;
  function read() {
    return value;
  }
  const shown = String(read() + Math.floor(1.5));
  console.log(shown, shown);
}();
```

## prints {"mode":"minify"}: code

```
"use strict";!function(unused,other){if(unused)return;let value=1;function read(){return value}const shown=String(read()+Math.floor(1.5));console.log(shown,shown)}();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";{let shown="2";console.log(shown,shown)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
"use strict";{let shown="2";console.log(shown,shown)}
```

## prints {"mode":"copy"}: code

```
"use strict";
// The program's one call, after its directive, prints its statements where
// what it is passed nothing reads and the `return` before them never runs.
!function (unused, other) {
	if (unused) return;
	let value = 1;
	function read() {
		return value;
	}
	const shown = String(read() + Math.floor(1.5));
	console.log(shown, shown);
}();

```

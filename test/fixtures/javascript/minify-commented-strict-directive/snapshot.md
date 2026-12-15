## tokenizes: tokens

```
comment[0,9|2,9|0,2]// string[10,22|11,21]="use strict" ;[22,23] export[24,30] function[31,39] name[40,41] ([41,42] )[42,43] {[44,45] comment[47,56|49,56|47,49]// string[58,70|59,69]="use strict" ;[70,71] name[73,80] .[80,81] name[81,84] ([84,85] this[85,89] )[89,90] ;[90,91] }[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: ExpressionStatement[10,23] directive="use strict"
    expression: Literal[10,22] value="use strict" raw="\"use strict\""
  body[1]: ExportNamedDeclaration[24,93]
    declaration: FunctionDeclaration[31,93]
      id: Identifier[40,41] name="f"
      body: BlockStatement[44,93]
        body[0]: ExpressionStatement[58,71] directive="use strict"
          expression: Literal[58,70] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[73,91]
          expression: CallExpression[73,90]
            callee: MemberExpression[73,84]
              object: Identifier[73,80] name="console"
              property: Identifier[81,84] name="log"
            arguments: ThisExpression[85,89]
```

## prints {"mode":"beautify"}: code

```
"use strict";
export function f() {
  "use strict";
  console.log(this);
}
```

## prints {"mode":"minify"}: code

```
"use strict";export function f(){"use strict";console.log(this)}
```

## prints {"mode":"minify","compress":{},"module":true,"mangle":false,"format":{"comments":true}}: code

```
//! outer
export function f(){
//! inner
console.log(this)}
```

## prints {"mode":"copy"}: code

```
//! outer
"use strict";
export function f() {
	//! inner
	"use strict";
	console.log(this);
}

```

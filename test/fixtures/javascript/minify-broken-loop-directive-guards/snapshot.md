## tokenizes: tokens

```
for[0,3] ([4,5] string[5,12|6,11]="other" ;[12,13] string[14,26|15,25]="use strict" ;[26,27] )[27,28] break[29,34] ;[34,35] try[36,39] {[40,41] name[43,49] =[50,51] num[52,53] ;[53,54] name[56,63] .[63,64] name[64,67] ([67,68] string[68,72|69,71]="ok" )[72,73] ;[73,74] }[75,76] catch[77,82] ([83,84] name[84,89] )[89,90] {[91,92] name[94,101] .[101,102] name[102,105] ([105,106] name[106,111] .[111,112] name[112,116] )[116,117] ;[117,118] }[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: ForStatement[0,35]
    init: Literal[5,12] value="other" raw="\"other\""
    test: Literal[14,26] value="use strict" raw="\"use strict\""
    body: BreakStatement[29,35]
  body[1]: TryStatement[36,120]
    block: BlockStatement[40,76]
      body[0]: ExpressionStatement[43,54]
        expression: AssignmentExpression[43,53] operator="="
          left: Identifier[43,49] name="leaked"
          right: Literal[52,53] value=1 raw="1"
      body[1]: ExpressionStatement[56,74]
        expression: CallExpression[56,73]
          callee: MemberExpression[56,67]
            object: Identifier[56,63] name="console"
            property: Identifier[64,67] name="log"
          arguments: Literal[68,72] value="ok" raw="\"ok\""
    handler: CatchClause[77,120]
      param: Identifier[84,89] name="error"
      body: BlockStatement[91,120]
        body: ExpressionStatement[94,118]
          expression: CallExpression[94,117]
            callee: MemberExpression[94,105]
              object: Identifier[94,101] name="console"
              property: Identifier[102,105] name="log"
            arguments: MemberExpression[106,116]
              object: Identifier[106,111] name="error"
              property: Identifier[112,116] name="name"
```

## prints {"mode":"beautify"}: code

```
for ("other"; "use strict";) break;
try {
  leaked = 1;
  console.log("ok");
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
for("other";"use strict";)break;try{leaked=1;console.log("ok")}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":5,"module":false,"sourceType":"script","compress":{"defaults":false,"loops":true,"dead_code":true,"side_effects":false},"mangle":false}: code

```
{"other";"use strict"}try{leaked=1;console.log("ok")}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
for ("other"; "use strict";) break;
try {
	leaked = 1;
	console.log("ok");
} catch (error) {
	console.log(error.name);
}

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
try{leaked=1,console.log("ok")}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
try{leaked=1,console.log("ok")}catch(o){console.log(o.name)}
```

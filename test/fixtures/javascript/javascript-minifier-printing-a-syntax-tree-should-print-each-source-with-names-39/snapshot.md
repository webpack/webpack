## tokenizes: tokens

```
string[0,15|1,14]="use strict" ;[15,16] string[17,23|18,22]="a\\b" ;[23,24] string[25,44|26,43]="x </script>-->" ;[44,45] string[46,55|47,54]="y\\<!--" ;[55,56] name[57,58] ([58,59] )[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,16] directive="use\\x20strict"
    expression: Literal[0,15] value="use strict" raw="'use\\x20strict'"
  body[1]: ExpressionStatement[17,24] directive="a\\\\b"
    expression: Literal[17,23] value="a\\b" raw="\"a\\\\b\""
  body[2]: ExpressionStatement[25,45] directive="x\\x20</script>-->"
    expression: Literal[25,44] value="x </script>-->" raw="'x\\x20</script>-->'"
  body[3]: ExpressionStatement[46,56] directive="y\\\\<!--"
    expression: Literal[46,55] value="y\\<!--" raw="\"y\\\\<!--\""
  body[4]: ExpressionStatement[57,60]
    expression: CallExpression[57,60]
      callee: Identifier[57,58] name="f"
```

## prints {"mode":"beautify"}: code

```
'use\x20strict';
"a\\b";
'x\x20<\/script>--\x3e';
"y\\\x3c!--";
f();
```

## prints {"mode":"minify"}: code

```
'use\x20strict';"a\\b";'x\x20<\/script>--\x3e';"y\\\x3c!--";f();
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
'use\x20strict'
"a\\b"
'x\x20<\/script>--\x3e'
"y\\\x3c!--"
f()

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
'use\x20strict';"a\\b";'x\x20<\/script>--\x3e';"y\\\x3c!--";f();
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
'use\x20strict';"a\\b";'x\x20<\/script>--\x3e';"y\\\x3c!--";f();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
'use\x20strict';"a\\b";'x\x20<\/script>--\x3e';"y\\\x3c!--";f();
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
'use\x20strict';"a\\b";'x\x20<\/script>--\x3e';"y\\\x3c!--";f();
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
'use\x20strict';"a\\b";'x\x20<\/script>--\x3e';"y\\\x3c!--";f();
```

## prints {"mode":"copy"}: code

```
'use\x20strict'; "a\\b"; 'x\x20</script>-->'; "y\\<!--"; f()
```

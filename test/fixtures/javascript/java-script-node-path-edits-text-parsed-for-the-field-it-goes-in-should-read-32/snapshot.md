## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[13,15]
    expression: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
"use strict";
a;
```

## prints {"mode":"minify"}: code

```
"use strict";a;
```

## prints {"mode":"copy"}: code

```
"use strict";a;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","source":"a;","do":"insert","args":["after","b;"]}]}}: code

```
"use strict";a;b;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","source":"a;","do":"insert","args":["after","b;"]}]}}: visits

```
ExpressionStatement[0,13]
ExpressionStatement[13,15] !insert
ExpressionStatement[15,15]
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","with(b);",{"node":"parent"}]}]}}: code

```
"use strict";a;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","with(b);",{"node":"parent"}]}]}}: visits

```
Identifier[13,14] !insert: javascript syntax: "with(b);" does not read as a Program's body: 'with' in strict mode (1:13)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":["use asm"]}]}}: code

```
"use asm";a;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":["use asm"]}]}}: visits

```
Literal[0,12] !setValue
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[1]}]}}: code

```
"use strict";a;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[1]}]}}: visits

```
Literal[0,12] !setValue: javascript syntax: a directive's literal holds a string; replace its statement instead
```

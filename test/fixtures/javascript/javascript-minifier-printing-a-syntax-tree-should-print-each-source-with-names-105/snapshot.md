## tokenizes: tokens

```
([0,1] string[1,4|2,3]="x" )[4,5] ;[5,6] string[7,19|8,18]="use strict" ;[19,20] name[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: Literal[1,4] value="x" raw="'x'"
  body[1]: ExpressionStatement[7,20]
    expression: Literal[7,19] value="use strict" raw="'use strict'"
  body[2]: ExpressionStatement[21,23]
    expression: Identifier[21,22] name="y"
```

## prints {"mode":"beautify"}: code

```
;"x";
"use strict";
y;
```

## prints {"mode":"minify"}: code

```
;"x";"use strict";y;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
y;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
y;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
y

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
y;
```

## prints {"mode":"copy"}: code

```
('x'); 'use strict'; y;
```

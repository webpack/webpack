## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] string[15,18|16,17]="x" )[18,19] ;[19,20] name[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,20]
    expression: Literal[15,18] value="x" raw="'x'"
  body[2]: ExpressionStatement[21,23]
    expression: Identifier[21,22] name="y"
```

## prints {"mode":"beautify"}: code

```
"use strict";
;;"x";
y;
```

## prints {"mode":"minify"}: code

```
"use strict";;"x";y;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
"use strict";y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
"use strict";y;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
'use strict';y;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
"use strict"
y

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
"use strict";y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
"use strict";y;
```

## prints {"mode":"copy"}: code

```
'use strict'; ('x'); y;
```

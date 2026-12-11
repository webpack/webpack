## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! string[20,32|21,31]="use strict" ;[32,33] name[34,41] .[41,42] name[42,45] ([45,46] num[46,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[20,33] directive="use strict"
    expression: Literal[20,32] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[34,48]
    expression: CallExpression[34,48]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments: Literal[46,47] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
"use strict";
console.log(1);
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
"use strict";console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
#!/usr/bin/env node
'use strict';console.log(1);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
#!/usr/bin/env node
/* p */
"use strict"
console.log(1)

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";console.log(1);
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
'use strict'; console.log(1)
```

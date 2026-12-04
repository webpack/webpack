## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! string[21,33|22,32]="use strict" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[21,34] directive="use strict"
    expression: Literal[21,33] value="use strict" raw="'use strict'"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
"use strict";
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
#!/usr/bin/env node
'use strict';
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
#!/usr/bin/env node
/* p */
"use strict"

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
#!/usr/bin/env node
"use strict";
```

## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] import[15,21] ([21,22] string[22,31|23,30]="test.js" )[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[15,33]
    expression: ImportExpression[15,32]
      source: Literal[22,31] value="test.js" raw="'test.js'"
```

## prints {"mode":"beautify"}: code

```
"use strict";

import("test.js");
```

## prints {"mode":"minify"}: code

```
"use strict";import("test.js");
```

## prints {"mode":"copy"}: code

```
"use strict";

import('test.js');

```

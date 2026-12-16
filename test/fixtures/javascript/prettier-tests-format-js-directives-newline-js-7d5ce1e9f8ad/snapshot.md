## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* string[13,25|14,24]="use strict" ;[25,26] import[28,34] name[35,36] name[37,41] string[42,45|43,44]="a" ;[45,46] name[48,49] ([49,50] )[50,51] ;[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: ExpressionStatement[13,26] directive="use strict"
    expression: Literal[13,25] value="use strict" raw="\"use strict\""
  body[1]: ImportDeclaration[28,46]
    specifiers: ImportDefaultSpecifier[35,36]
      local: Identifier[35,36] name="a"
    source: Literal[42,45] value="a" raw="\"a\""
  body[2]: ExpressionStatement[48,52]
    expression: CallExpression[48,51]
      callee: Identifier[48,49] name="a"
```

## prints {"mode":"beautify"}: code

```
"use strict";

import a from "a";

a();
```

## prints {"mode":"minify"}: code

```
"use strict";import a from"a";a();
```

## prints {"mode":"copy"}: code

```
/* @flow */

"use strict";

import a from "a";

a();

```

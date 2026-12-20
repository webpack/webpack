## tokenizes: tokens

```
comment[0,5|2,5|0,2]// string[6,18|7,17]="use strict" ;[18,19] comment[20,25|22,25|20,22]// string[26,38|27,37]="use strict" ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[6,19] directive="use strict"
    expression: Literal[6,18] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[26,39] directive="use strict"
    expression: Literal[26,38] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
"use strict";
```

## prints {"mode":"minify"}: code

```
"use strict";"use strict";
```

## prints {"mode":"copy"}: code

```
// 1;
"use strict";
// 2;
"use strict";

```

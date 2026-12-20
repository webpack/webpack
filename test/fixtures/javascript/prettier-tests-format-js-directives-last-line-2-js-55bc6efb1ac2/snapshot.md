## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
```

## prints {"mode":"beautify"}: code

```
"use strict";
```

## prints {"mode":"copy"}: code

```
'use strict';


```

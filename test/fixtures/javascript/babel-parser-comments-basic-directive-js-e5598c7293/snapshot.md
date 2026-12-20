## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* string[7,19|8,18]="use strict" comment[19,26|21,24|19,21]/* ;[26,27] comment[27,34|29,32|27,29]/* end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[7,27] directive="use strict"
    expression: Literal[7,19] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
"use strict";
```

## prints {"mode":"copy"}: code

```
/* 1 */"use strict"/* 2 */;/* 3 */

```

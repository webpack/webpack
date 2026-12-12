## tokenizes: tokens

```
string[0,15|1,14]="use strict" ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16] directive="use\\x20strict"
    expression: Literal[0,15] value="use strict" raw="\"use\\x20strict\""
```

## prints {"mode":"beautify"}: code

```
"use\x20strict";
```

## prints {"mode":"copy"}: code

```
"use\x20strict";

```

## tokenizes: tokens

```
string[0,12|1,11]="use strict" +/-[13,14] num[15,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: BinaryExpression[0,17] operator="+"
      left: Literal[0,12] value="use strict" raw="\"use strict\""
      right: Literal[15,17] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
"use strict" + 42;
```

## prints {"mode":"minify"}: code

```
"use strict"+42;
```

## prints {"mode":"copy"}: code

```
"use strict" + 42

```

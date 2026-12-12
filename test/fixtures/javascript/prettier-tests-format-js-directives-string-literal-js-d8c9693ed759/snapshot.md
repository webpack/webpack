## tokenizes: tokens

```
comment[0,76|2,76|0,2]// ([77,78] string[78,90|79,89]="use strict" )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: ExpressionStatement[77,92]
    expression: Literal[78,90] value="use strict" raw="\"use strict\""
```

## prints {"mode":"beautify"}: code

```
;"use strict";
```

## prints {"mode":"copy"}: code

```
// Parentheses around expression statement should be preserved in this case.
("use strict");

```

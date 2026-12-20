## tokenizes: tokens

```
import[0,6] ([6,7] string[7,16|8,15]="test.js" )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ImportExpression[0,17]
      source: Literal[7,16] value="test.js" raw="'test.js'"
```

## prints {"mode":"beautify"}: code

```
import("test.js");
```

## prints {"mode":"copy"}: code

```
import('test.js');

```

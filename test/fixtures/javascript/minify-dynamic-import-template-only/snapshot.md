## tokenizes: tokens

```
import[0,6] ([6,7] string[7,17|8,16]="./one.js" )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ImportExpression[0,18]
      source: Literal[7,17] value="./one.js" raw="'./one.js'"
```

## prints {"mode":"beautify"}: code

```
import("./one.js");
```

## prints {"mode":"copy"}: code

```
import('./one.js');

```

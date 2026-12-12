## tokenizes: tokens

```
import[0,6] ([6,7] name[7,8] )[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ImportExpression[0,9]
      source: Identifier[7,8] name="x"
```

## prints {"mode":"beautify"}: code

```
import(x);
```

## prints {"mode":"copy"}: code

```
import(x)
```

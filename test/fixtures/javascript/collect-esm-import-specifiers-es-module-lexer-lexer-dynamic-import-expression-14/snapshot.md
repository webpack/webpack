## tokenizes: tokens

```
import[0,6] ([6,7] name[7,8] ,[8,9] ([10,11] name[11,12] )[12,13] )[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ImportExpression[0,14]
      source: Identifier[7,8] name="x"
      options: Identifier[11,12] name="y"
```

## prints {"mode":"beautify"}: code

```
import(x, y);
```

## prints {"mode":"minify"}: code

```
import(x,y);
```

## prints {"mode":"copy"}: code

```
import(x, (y))
```

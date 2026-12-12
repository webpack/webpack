## tokenizes: tokens

```
import[0,6] ([6,7] ([7,8] name[8,9] ,[9,10] name[11,12] )[12,13] ,[13,14] name[15,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,21]
      source: SequenceExpression[8,12]
        expressions[0]: Identifier[8,9] name="a"
        expressions[1]: Identifier[11,12] name="b"
      options: Identifier[15,20] name="attrs"
```

## prints {"mode":"beautify"}: code

```
import((a, b), attrs);
```

## prints {"mode":"minify"}: code

```
import((a,b),attrs);
```

## prints {"mode":"copy"}: code

```
import((a, b), attrs)
```

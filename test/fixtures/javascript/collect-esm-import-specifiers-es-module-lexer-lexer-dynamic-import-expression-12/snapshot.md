## tokenizes: tokens

```
import[0,6] ([6,7] name[7,10] ,[10,11] [[12,13] num[13,14] ,[14,15] num[16,17] ][17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ImportExpression[0,19]
      source: Identifier[7,10] name="foo"
      options: ArrayExpression[12,18]
        elements[0]: Literal[13,14] value=1 raw="1"
        elements[1]: Literal[16,17] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
import(foo, [1, 2]);
```

## prints {"mode":"minify"}: code

```
import(foo,[1,2]);
```

## prints {"mode":"copy"}: code

```
import(foo, [1, 2])
```

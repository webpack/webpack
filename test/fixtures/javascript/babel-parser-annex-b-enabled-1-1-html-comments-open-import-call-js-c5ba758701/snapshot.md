## tokenizes: tokens

```
import[0,6] comment[7,13|11,13|7,11]<!-- ([14,15] string[15,18|16,17]="a" )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: ExpressionStatement[0,20]
    expression: ImportExpression[0,19]
      source: Literal[15,18] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```

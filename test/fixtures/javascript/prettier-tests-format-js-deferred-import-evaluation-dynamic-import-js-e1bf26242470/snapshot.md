## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] string[13,18|14,17]="foo" )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ImportExpression[0,19] phase="defer"
      source: Literal[13,18] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import.defer("foo");
```

## prints {"mode":"copy"}: code

```
import.defer("foo");

```

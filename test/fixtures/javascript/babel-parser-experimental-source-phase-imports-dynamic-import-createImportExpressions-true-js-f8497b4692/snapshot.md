## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] ([13,14] string[14,19|15,18]="foo" )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,20] phase="source"
      source: Literal[14,19] value="foo" raw="\"foo\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import.source("foo");
```

## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] ([13,14] string[14,19|15,18]="foo" )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,20] phase="source"
      source: Literal[14,19] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
import.source("foo");
```

## prints {"mode":"copy"}: code

```
import.source("foo");

```

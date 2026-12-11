## tokenizes: tokens

```
import[0,6] ([6,7] string[7,14|8,13]="./foo" )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,15]
      source: Literal[7,14] value="./foo" raw="\"./foo\""
```

## prints {"mode":"beautify"}: code

```
import("./foo");
```

## prints {"mode":"copy"}: code

```
import("./foo")
```

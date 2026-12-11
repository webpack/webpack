## tokenizes: tokens

```
import[0,6] ([6,7] string[7,15|8,14]="module" )[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,16]
      source: Literal[7,15] value="module" raw="\"module\""
```

## prints {"mode":"beautify"}: code

```
import("module");
```

## prints {"mode":"copy"}: code

```
import("module");

```

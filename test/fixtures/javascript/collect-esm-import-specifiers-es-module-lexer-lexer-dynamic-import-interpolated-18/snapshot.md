## tokenizes: tokens

```
import[0,6] ([6,7] string[7,10|8,9]="a" +/-[11,12] name[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,15]
      source: BinaryExpression[7,14] operator="+"
        left: Literal[7,10] value="a" raw="\"a\""
        right: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
import("a" + x);
```

## prints {"mode":"minify"}: code

```
import("a"+x);
```

## prints {"mode":"copy"}: code

```
import("a" + x)
```

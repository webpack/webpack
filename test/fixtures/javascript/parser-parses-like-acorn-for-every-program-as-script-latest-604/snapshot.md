## tokenizes: tokens

```
import[0,6] ([6,7] string[7,10|8,9]="x" ,[10,11] {[12,13] }[13,14] ,[14,15] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ImportExpression[0,17]
      source: Literal[7,10] value="x" raw="'x'"
      options: ObjectExpression[12,14]
```

## prints {"mode":"beautify"}: code

```
import("x", {});
```

## prints {"mode":"minify"}: code

```
import("x",{});
```

## prints {"mode":"copy"}: code

```
import('x', {}, );
```

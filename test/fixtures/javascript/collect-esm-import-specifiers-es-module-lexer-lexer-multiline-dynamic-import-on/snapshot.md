## tokenizes: tokens

```
import[0,6] ([6,7] string[8,30|9,29]="./statehashထ.js" )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ImportExpression[0,32]
      source: Literal[8,30] value="./statehashထ.js" raw="\"./statehash\\u1011.js\""
```

## prints {"mode":"beautify"}: code

```
import("./statehashထ.js");
```

## prints {"mode":"copy"}: code

```
"import(\n\"./statehash\\u1011.js\"\r)"
```

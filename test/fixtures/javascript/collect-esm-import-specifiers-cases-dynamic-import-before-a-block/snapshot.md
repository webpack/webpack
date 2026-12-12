## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" )[12,13] {[14,15] }[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: ImportExpression[0,13]
      source: Literal[7,12] value="./a" raw="\"./a\""
  body[1]: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
import("./a");
{}
```

## prints {"mode":"minify"}: code

```
import("./a");{}
```

## prints {"mode":"copy"}: code

```
import("./a")
{}

```

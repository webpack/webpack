## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" +/-[13,14] name[15,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,20]
      source: BinaryExpression[7,19] operator="+"
        left: Literal[7,12] value="./a" raw="\"./a\""
        right: Identifier[15,19] name="name"
```

## prints {"mode":"beautify"}: code

```
import("./a" + name);
```

## prints {"mode":"minify"}: code

```
import("./a"+name);
```

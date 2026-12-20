## tokenizes: tokens

```
import[0,6] ([6,7] ([7,8] string[8,16|9,15]="./nope" )[16,17] +/-[18,19] name[20,21] )[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ImportExpression[0,22]
      source: BinaryExpression[7,21] operator="+"
        left: Literal[8,16] value="./nope" raw="\"./nope\""
        right: Identifier[20,21] name="a"
```

## prints {"mode":"beautify"}: code

```
import("./nope" + a);
```

## prints {"mode":"minify"}: code

```
import("./nope"+a);
```

## prints {"mode":"copy"}: code

```
import(("./nope") + a);
```

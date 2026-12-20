## tokenizes: tokens

```
import[0,6] ([6,7] comment[7,14|9,12|7,9]/* string[15,20|16,19]="./a" )[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: ImportExpression[0,21]
      source: Literal[15,20] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import("./a");
```

## prints {"mode":"copy"}: code

```
import(/* c */ "./a");
```

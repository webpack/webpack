## tokenizes: tokens

```
import[0,6] comment[7,14|9,12|7,9]/* ([15,16] string[16,21|17,20]="./a" )[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ImportExpression[0,22]
      source: Literal[16,21] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import("./a");
```

## prints {"mode":"copy"}: code

```
import /* c */ ("./a");
```

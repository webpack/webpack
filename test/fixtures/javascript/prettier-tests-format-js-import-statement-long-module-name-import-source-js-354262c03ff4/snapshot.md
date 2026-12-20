## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] ([13,14] string[14,94|15,93]="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[94,95] ;[95,96] import[97,103] .[103,104] name[104,110] ([110,111] comment[114,124|116,124|114,116]// string[127,207|128,206]="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: ExpressionStatement[0,96]
    expression: ImportExpression[0,95] phase="source"
      source: Literal[14,94] value="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[1]: ExpressionStatement[97,209]
    expression: ImportExpression[97,209] phase="source"
      source: Literal[127,207] value="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
```

## prints {"mode":"beautify"}: code

```
import.source("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
import.source("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"minify"}: code

```
import.source("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");import.source("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"copy"}: code

```
import.source("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
import.source(
  // Comment
  "./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
)

```

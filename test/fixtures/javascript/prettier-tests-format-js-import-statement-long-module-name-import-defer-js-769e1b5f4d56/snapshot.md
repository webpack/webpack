## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] string[13,93|14,92]="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[93,94] ;[94,95] import[96,102] .[102,103] name[103,108] ([108,109] comment[112,122|114,122|112,114]// string[125,205|126,204]="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: ExpressionStatement[0,95]
    expression: ImportExpression[0,94] phase="defer"
      source: Literal[13,93] value="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
  body[1]: ExpressionStatement[96,207]
    expression: ImportExpression[96,207] phase="defer"
      source: Literal[125,205] value="./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="\"./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module\""
```

## prints {"mode":"beautify"}: code

```
import.defer("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
import.defer("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"minify"}: code

```
import.defer("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");import.defer("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"copy"}: code

```
import.defer("./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
import.defer(
  // Comment
  "./a/long/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
)

```

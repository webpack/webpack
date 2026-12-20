## tokenizes: tokens

```
comment[0,59|2,59|0,2]// var[60,63] name[64,68] =[69,70] string[71,98|72,97]="shouldHaveFilenameLocProp" ;[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: VariableDeclaration[60,99] kind="var"
    declarations: VariableDeclarator[64,98]
      id: Identifier[64,68] name="node"
      init: Literal[71,98] value="shouldHaveFilenameLocProp" raw="\"shouldHaveFilenameLocProp\""
```

## prints {"mode":"beautify"}: code

```
var node = "shouldHaveFilenameLocProp";
```

## prints {"mode":"minify"}: code

```
var node="shouldHaveFilenameLocProp";
```

## prints {"mode":"copy"}: code

```
// This comment should have a filename prop attached to loc
var node = "shouldHaveFilenameLocProp";

```

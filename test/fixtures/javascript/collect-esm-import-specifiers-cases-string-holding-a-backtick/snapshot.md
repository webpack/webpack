## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] string[10,13|11,12]="`" ;[13,14] import[15,21] string[22,27|23,26]="./a" ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,7] name="s"
      init: Literal[10,13] value="`" raw="\"`\""
  body[1]: ImportDeclaration[15,28]
    source: Literal[22,27] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = "`";
import "./a";
```

## prints {"mode":"minify"}: code

```
const s="`";import"./a";
```

## prints {"mode":"copy"}: code

```
const s = "`"; import "./a";
```

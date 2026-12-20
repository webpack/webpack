## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] string[10,27|11,26]="import './nope'" ;[27,28] import[29,35] string[36,41|37,40]="./a" ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,7] name="s"
      init: Literal[10,27] value="import './nope'" raw="\"import './nope'\""
  body[1]: ImportDeclaration[29,42]
    source: Literal[36,41] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const s = "import './nope'";
import "./a";
```

## prints {"mode":"minify"}: code

```
const s="import './nope'";import"./a";
```

## prints {"mode":"copy"}: code

```
const s = "import './nope'"; import "./a";
```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] typeof[10,16] regexp[17,20|18,19]=/"/ ;[20,21] import[22,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="t"
      init: UnaryExpression[10,20] prefix operator="typeof"
        argument: Literal[17,20] raw="/\"/"
  body[1]: ImportDeclaration[22,35]
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const t = typeof /"/;
import "./a";
```

## prints {"mode":"minify"}: code

```
const t=typeof/"/;import"./a";
```

## prints {"mode":"copy"}: code

```
const t = typeof /"/; import "./a";
```

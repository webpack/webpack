## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] regexp[16,19|17,18]=/"/ ;[19,20] import[21,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,19] expression
        body: Literal[16,19] raw="/\"/"
  body[1]: ImportDeclaration[21,34]
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const f = () => /"/;
import "./a";
```

## prints {"mode":"minify"}: code

```
const f=()=>/"/;import"./a";
```

## prints {"mode":"copy"}: code

```
const f = () => /"/; import "./a";
```

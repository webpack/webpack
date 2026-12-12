## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] comment[10,17|12,15|10,12]/* regexp[18,21|19,20]=/"/ ;[21,22] import[23,29] string[30,35|31,34]="./a" ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,7] name="r"
      init: Literal[18,21] raw="/\"/"
  body[1]: ImportDeclaration[23,36]
    source: Literal[30,35] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const r = /"/;
import "./a";
```

## prints {"mode":"minify"}: code

```
const r=/"/;import"./a";
```

## prints {"mode":"copy"}: code

```
const r = /* c */ /"/; import "./a";
```

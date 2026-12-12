## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] comment[10,17|12,15|10,12]/* comment[18,22|20,22|18,20]// regexp[23,26|24,25]=/"/ ;[26,27] import[28,34] string[35,40|36,39]="./a" ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,7] name="r"
      init: Literal[23,26] raw="/\"/"
  body[1]: ImportDeclaration[28,41]
    source: Literal[35,40] value="./a" raw="\"./a\""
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
const r = /* c */ // d
/"/; import "./a";
```

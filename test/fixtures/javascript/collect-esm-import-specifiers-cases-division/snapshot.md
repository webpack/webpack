## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] /[12,13] name[14,15] /[16,17] name[18,19] ;[19,20] import[21,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,19] operator="/"
        left: BinaryExpression[10,15] operator="/"
          left: Identifier[10,11] name="a"
          right: Identifier[14,15] name="b"
        right: Identifier[18,19] name="c"
  body[1]: ImportDeclaration[21,34]
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = a / b / c;
import "./a";
```

## prints {"mode":"minify"}: code

```
const x=a/b/c;import"./a";
```

## prints {"mode":"copy"}: code

```
const x = a / b / c; import "./a";
```

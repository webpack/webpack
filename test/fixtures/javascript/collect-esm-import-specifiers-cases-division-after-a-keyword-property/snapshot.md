## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] .[11,12] return[12,18] /[19,20] num[21,22] ;[22,23] const[24,29] name[30,31] =[32,33] string[34,37|35,36]="/" ;[37,38] import[39,45] string[46,51|47,50]="./a" ;[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,22] operator="/"
        left: MemberExpression[10,18]
          object: Identifier[10,11] name="a"
          property: Identifier[12,18] name="return"
        right: Literal[21,22] value=2 raw="2"
  body[1]: VariableDeclaration[24,38] kind="const"
    declarations: VariableDeclarator[30,37]
      id: Identifier[30,31] name="y"
      init: Literal[34,37] value="/" raw="\"/\""
  body[2]: ImportDeclaration[39,52]
    source: Literal[46,51] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = a.return / 2;
const y = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
const x=a.return/2;const y="/";import"./a";
```

## prints {"mode":"copy"}: code

```
const x = a.return / 2; const y = "/"; import "./a";
```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] [[11,12] num[12,13] ][13,14] /[15,16] num[17,18] ;[18,19] const[20,25] name[26,27] =[28,29] string[30,33|31,32]="/" ;[33,34] import[35,41] string[42,47|43,46]="./a" ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,7] name="x"
      init: BinaryExpression[10,18] operator="/"
        left: MemberExpression[10,14] computed
          object: Identifier[10,11] name="a"
          property: Literal[12,13] value=0 raw="0"
        right: Literal[17,18] value=2 raw="2"
  body[1]: VariableDeclaration[20,34] kind="const"
    declarations: VariableDeclarator[26,33]
      id: Identifier[26,27] name="y"
      init: Literal[30,33] value="/" raw="\"/\""
  body[2]: ImportDeclaration[35,48]
    source: Literal[42,47] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const x = a[0] / 2;
const y = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
const x=a[0]/2;const y="/";import"./a";
```

## prints {"mode":"copy"}: code

```
const x = a[0] / 2; const y = "/"; import "./a";
```

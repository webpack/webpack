## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,20] ;[20,21] const[22,27] name[28,34] =[35,36] num[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,11] name="first"
      init: Identifier[14,20] name="second"
  body[1]: VariableDeclaration[22,39] kind="const"
    declarations: VariableDeclarator[28,38]
      id: Identifier[28,34] name="second"
      init: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const first = second;
const second = 1;
```

## prints {"mode":"minify"}: code

```
const first=second;const second=1;
```

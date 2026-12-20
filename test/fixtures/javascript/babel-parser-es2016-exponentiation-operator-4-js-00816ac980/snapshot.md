## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] num[14,15] **[16,18] num[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,11] name="squared"
      init: BinaryExpression[14,20] operator="**"
        left: Literal[14,15] value=2 raw="2"
        right: Literal[19,20] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var squared = 2 ** 2;
```

## prints {"mode":"minify"}: code

```
var squared=2**2;
```

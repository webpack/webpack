## tokenizes: tokens

```
name[0,5] name[6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="using"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Identifier[10,11] name="b"
```

## prints {"mode":"beautify"}: code

```
using a = b;
```

## prints {"mode":"minify"}: code

```
using a=b;
```

## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: ArrayPattern[4,7]
        elements: Identifier[5,6] name="a"
      init: Identifier[10,11] name="b"
```

## prints {"mode":"beautify"}: code

```
let [a] = b;
```

## prints {"mode":"minify"}: code

```
let[a]=b;
```

## prints {"mode":"copy"}: code

```
let
[a] = b;
```

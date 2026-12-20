## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] name[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Identifier[8,9] name="a"
```

## prints {"mode":"beautify"}: code

```
let a = a;
```

## prints {"mode":"minify"}: code

```
let a=a;
```

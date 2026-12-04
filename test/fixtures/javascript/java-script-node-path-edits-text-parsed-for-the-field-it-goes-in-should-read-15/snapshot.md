## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
let a;
```

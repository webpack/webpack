## tokenizes: tokens

```
name[0,3] name[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[8,9]
      id: Identifier[8,9] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
let a;
```

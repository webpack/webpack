## tokenizes: tokens

```
name[0,3] name[4,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,9] kind="let"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="𝐢𝐧"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
let 𝐢𝐧;
```

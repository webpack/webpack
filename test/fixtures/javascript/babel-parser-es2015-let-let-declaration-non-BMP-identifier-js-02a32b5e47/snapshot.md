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

## prints {"mode":"beautify"}: code

```
let 𝐢𝐧;
```

## prints {"mode":"copy"}: code

```
let 𝐢𝐧;

```

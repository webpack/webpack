## tokenizes: tokens

```
name[0,3] name[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: VariableDeclaration[0,5] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
```

## prints {"mode":"beautify"}: code

```
let x;
```

## prints {"mode":"copy"}: code

```
let x
```

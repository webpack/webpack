## tokenizes: tokens

```
name[0,3] name[4,5] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: VariableDeclaration[0,5] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="℮"
```

## prints {"mode":"beautify"}: code

```
let ℮;
```

## prints {"mode":"copy"}: code

```
let ℮

```

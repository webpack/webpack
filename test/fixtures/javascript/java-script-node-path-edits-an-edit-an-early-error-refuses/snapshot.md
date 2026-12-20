## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
```

## prints {"mode":"copy"}: code

```
let a;

```

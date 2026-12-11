## tokenizes: tokens

```
var[0,3] name[4,12]="ABC" ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,12] name="ABC"
```

## prints {"mode":"beautify"}: code

```
var ABC;
```

## prints {"mode":"copy"}: code

```
var \u{41}BC;

```

## tokenizes: tokens

```
var[0,3] name[4,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,6]
      id: Identifier[4,6] name="𞸀"
```

## prints {"mode":"beautify"}: code

```
var 𞸀;
```

## prints {"mode":"copy"}: code

```
var 𞸀

```

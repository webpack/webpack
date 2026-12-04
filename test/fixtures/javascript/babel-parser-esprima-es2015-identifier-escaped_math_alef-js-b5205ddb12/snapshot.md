## tokenizes: tokens

```
var[0,3] name[4,13]="𞸀" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,13] name="𞸀"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var 𞸀;
```

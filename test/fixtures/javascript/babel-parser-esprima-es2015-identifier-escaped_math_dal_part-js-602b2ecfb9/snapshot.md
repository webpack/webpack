## tokenizes: tokens

```
var[0,3] name[4,14]="_𞸃" end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,14] name="_𞸃"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var _𞸃;
```

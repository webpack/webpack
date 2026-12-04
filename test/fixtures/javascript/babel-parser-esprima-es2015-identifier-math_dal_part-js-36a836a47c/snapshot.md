## tokenizes: tokens

```
var[0,3] name[4,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: VariableDeclaration[0,7] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="_𞸃"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var _𞸃;
```

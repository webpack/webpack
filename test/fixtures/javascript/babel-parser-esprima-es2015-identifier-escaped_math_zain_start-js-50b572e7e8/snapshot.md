## tokenizes: tokens

```
var[0,3] name[4,15]="𞸆_$" end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,15] name="𞸆_$"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var 𞸆_$;
```

## tokenizes: tokens

```
var[0,3] name[4,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="𞸊𞸋"
```

## prints {"mode":"beautify"}: code

```
var 𞸊𞸋;
```

## prints {"mode":"copy"}: code

```
var 𞸊𞸋

```

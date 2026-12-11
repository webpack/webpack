## tokenizes: tokens

```
var[0,3] name[4,22]="𞸊𞸋" end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,22] name="𞸊𞸋"
```

## prints {"mode":"beautify"}: code

```
var 𞸊𞸋;
```

## prints {"mode":"copy"}: code

```
var \u{1EE0A}\u{1EE0B}

```

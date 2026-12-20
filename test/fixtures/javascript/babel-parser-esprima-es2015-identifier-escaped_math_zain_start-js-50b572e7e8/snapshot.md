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

## prints {"mode":"beautify"}: code

```
var 𞸆_$;
```

## prints {"mode":"copy"}: code

```
var \u{1EE06}_$

```

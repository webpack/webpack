## tokenizes: tokens

```
var[0,3] name[4,11]="℘℘" end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,11] name="℘℘"
```

## prints {"mode":"beautify"}: code

```
var ℘℘;
```

## prints {"mode":"copy"}: code

```
var ℘\u2118

```

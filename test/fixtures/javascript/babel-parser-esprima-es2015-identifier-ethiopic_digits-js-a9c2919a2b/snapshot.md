## tokenizes: tokens

```
var[0,3] name[4,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,14] name="_፩፪፫፬፭፮፯፰፱"
```

## prints {"mode":"beautify"}: code

```
var _፩፪፫፬፭፮፯፰፱;
```

## prints {"mode":"copy"}: code

```
var _፩፪፫፬፭፮፯፰፱

```

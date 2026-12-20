## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,41|9,39|40,41]=/[\uD834\uDF06-\uD834\uDF08a-z]/u end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: VariableDeclaration[0,41] kind="var"
    declarations: VariableDeclarator[4,41]
      id: Identifier[4,5] name="x"
      init: Literal[8,41] raw="/[\\uD834\\uDF06-\\uD834\\uDF08a-z]/u"
```

## prints {"mode":"beautify"}: code

```
var x = /[\uD834\uDF06-\uD834\uDF08a-z]/u;
```

## prints {"mode":"minify"}: code

```
var x=/[\uD834\uDF06-\uD834\uDF08a-z]/u;
```

## prints {"mode":"copy"}: code

```
var x = /[\uD834\uDF06-\uD834\uDF08a-z]/u

```

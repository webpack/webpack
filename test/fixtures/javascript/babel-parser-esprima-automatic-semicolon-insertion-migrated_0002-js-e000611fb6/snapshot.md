## tokenizes: tokens

```
var[0,3] name[4,5] comment[6,19|8,17|6,8]/* ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
```

## prints {"mode":"beautify"}: code

```
var x;
```

## prints {"mode":"copy"}: code

```
var x /* comment */;

```

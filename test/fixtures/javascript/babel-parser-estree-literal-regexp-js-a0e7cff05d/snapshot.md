## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,13|9,11|12,13]=/.*/i ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="a"
      init: Literal[8,13] raw="/.*/i"
```

## prints {"mode":"beautify"}: code

```
var a = /.*/i;
```

## prints {"mode":"minify"}: code

```
var a=/.*/i;
```

## prints {"mode":"copy"}: code

```
var a = /.*/i;

```

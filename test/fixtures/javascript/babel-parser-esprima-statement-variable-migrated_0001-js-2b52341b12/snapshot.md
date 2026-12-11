## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,9] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
    declarations[1]: VariableDeclarator[7,8]
      id: Identifier[7,8] name="y"
```

## prints {"mode":"beautify"}: code

```
var x, y;
```

## prints {"mode":"minify"}: code

```
var x,y;
```

## prints {"mode":"copy"}: code

```
var x, y;

```

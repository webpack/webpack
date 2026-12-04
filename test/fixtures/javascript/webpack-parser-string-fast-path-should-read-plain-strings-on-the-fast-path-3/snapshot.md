## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,10|9,9]="" end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] raw="\"\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var x="";
```

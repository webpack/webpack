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

## prints {"mode":"beautify"}: code

```
var x = "";
```

## prints {"mode":"minify"}: code

```
var x="";
```

## prints {"mode":"copy"}: code

```
var x = ""
```

## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,15|9,14]="it's" end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,5] name="x"
      init: Literal[8,15] value="it's" raw="'it\\'s'"
```

## prints {"mode":"beautify"}: code

```
var x = "it's";
```

## prints {"mode":"minify"}: code

```
var x="it's";
```

## prints {"mode":"copy"}: code

```
var x = 'it\'s'
```

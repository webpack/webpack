## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,14|9,13]="a\u000bb" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="x"
      init: Literal[8,14] value="a\u000bb" raw="\"a\\vb\""
```

## prints {"mode":"beautify"}: code

```
var x = "a\vb";
```

## prints {"mode":"minify"}: code

```
var x="a\vb";
```

## prints {"mode":"copy"}: code

```
var x = "a\vb"
```

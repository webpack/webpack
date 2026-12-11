## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="string" ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="a"
      init: Literal[8,16] value="string" raw="\"string\""
```

## prints {"mode":"beautify"}: code

```
var a = "string";
```

## prints {"mode":"minify"}: code

```
var a="string";
```

## prints {"mode":"copy"}: code

```
var a = "string";

```

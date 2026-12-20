## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,13]=31n end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="x"
      init: Literal[8,13] value=31n raw="0x1Fn"
```

## prints {"mode":"beautify"}: code

```
var x = 0x1Fn;
```

## prints {"mode":"minify"}: code

```
var x=0x1Fn;
```

## prints {"mode":"copy"}: code

```
var x = 0x1Fn
```

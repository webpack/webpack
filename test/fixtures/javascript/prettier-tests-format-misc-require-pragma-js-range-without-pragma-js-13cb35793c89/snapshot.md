## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] true[11,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,8] name="test"
      init: Literal[11,15] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
var test = true;
```

## prints {"mode":"minify"}: code

```
var test=true;
```

## prints {"mode":"copy"}: code

```
var test = true

```

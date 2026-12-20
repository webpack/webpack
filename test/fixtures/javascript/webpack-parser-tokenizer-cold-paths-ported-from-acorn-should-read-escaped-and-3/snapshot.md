## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] num[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,6] name="𝐀"
      init: Literal[9,10] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var 𝐀 = 1;
```

## prints {"mode":"minify"}: code

```
var 𝐀=1;
```

## prints {"mode":"copy"}: code

```
var 𝐀 = 1
```

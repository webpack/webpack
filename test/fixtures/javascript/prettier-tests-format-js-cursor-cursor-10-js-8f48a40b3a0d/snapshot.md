## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,11] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="y"
      init: Literal[10,11] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const y = 5;
```

## prints {"mode":"minify"}: code

```
const y=5;
```

## prints {"mode":"copy"}: code

```
const y = 5





  
```

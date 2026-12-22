## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = 1;
```

## prints {"mode":"minify"}: code

```
let a=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclarator"],"exit":false,"at":[{"type":"VariableDeclarator","do":"replaceWith","args":["[b]",{"node":"id"}]}]}}: code

```
let[b]=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclarator"],"exit":false,"at":[{"type":"VariableDeclarator","do":"replaceWith","args":["[b]",{"node":"id"}]}]}}: visits

```
VariableDeclarator[4,9] !replaceWith
```

## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = 1;
```

## prints {"mode":"minify"}: code

```
let a=1;
```

## prints {"mode":"copy"}: code

```
let a=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"val"]}]}}: code

```
let a=1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"val"]}]}}: visits

```
VariableDeclaration[0,8] !setText: javascript syntax: a VariableDeclaration's kind cannot be "val": no declaration reads so here
```

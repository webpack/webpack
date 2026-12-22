## tokenizes: tokens

```
var[0,3] [[4,5] name[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: ArrayPattern[4,7]
        elements: Identifier[5,6] name="a"
      init: Identifier[10,11] name="d"
```

## prints {"mode":"beautify"}: code

```
var [a] = d;
```

## prints {"mode":"minify"}: code

```
var[a]=d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","{ b }"]}]}}: code

```
var[a,{b}]=d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","{ b }"]}]}}: visits

```
Identifier[5,6] !insert
Identifier[6,6]
Identifier[6,6]
Identifier[10,11]
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","e.f"]}]}}: code

```
var[a]=d;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","e.f"]}]}}: visits

```
Identifier[5,6] !insert: javascript syntax: "e.f" does not read as an ArrayPattern's elements: Unexpected token (1:12)
Identifier[10,11] !insert: javascript syntax: a VariableDeclarator's init holds one node; replace it instead
```

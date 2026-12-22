## tokenizes: tokens

```
name[0,1] ;[1,2] name[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[2,4]
    expression: Identifier[2,3] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
b;
```

## prints {"mode":"minify"}: code

```
a;b;
```

## prints {"mode":"copy"}: code

```
a;b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","c()",{"node":"parent"}]}]}}: code

```
a;c();b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","c()",{"node":"parent"}]}]}}: visits

```
Identifier[0,1] !insert
Identifier[2,2]
Identifier[2,3]
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"remove"},{"type":"ExpressionStatement","do":"remove","args":[{"node":"self"}]}]}}: visits

```
ExpressionStatement[0,2] !remove !remove: javascript syntax: the ExpressionStatement is not in the tree
ExpressionStatement[2,4] !remove !remove: javascript syntax: the ExpressionStatement is not in the tree
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","source":"a;","do":"replaceWith","args":[["c;","d;"]]}]}}: code

```
c;d;b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","source":"a;","do":"replaceWith","args":[["c;","d;"]]}]}}: visits

```
ExpressionStatement[0,2] !replaceWith
ExpressionStatement[0,0]
ExpressionStatement[0,0]
ExpressionStatement[2,4]
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"fields":["source"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","c",{"node":"parent"}]},{"type":"Identifier","name":"b","do":"insert","args":["before","d",{"node":"parent"}]}]}}: code

```
a;c;d;b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"fields":["source"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":["after","c",{"node":"parent"}]},{"type":"Identifier","name":"b","do":"insert","args":["before","d",{"node":"parent"}]}]}}: visits

```
Identifier[0,1] source="a" !insert
Identifier[2,2] source=""
Identifier[2,3] source="b" !insert
Identifier[2,2] source=""
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","on":"exit","source":"a;","do":"remove"}]}}: code

```
b;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","on":"exit","source":"a;","do":"remove"}]}}: visits

```
ExpressionStatement[0,2]
/ExpressionStatement !remove
ExpressionStatement[2,4]
```

## prints {"visit":{"types":["Identifier"],"fields":["source"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","c",{"node":"parent"}]},{"type":"Identifier","do":"stop"}]}}: visits

```
Identifier[0,1] source="a" !insert !stop
```

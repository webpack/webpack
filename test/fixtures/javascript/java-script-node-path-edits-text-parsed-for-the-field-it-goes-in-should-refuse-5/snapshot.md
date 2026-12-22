## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: IfStatement[0,6]
    test: Identifier[3,4] name="a"
    consequent: EmptyStatement[5,6]
```

## prints {"mode":"beautify"}: code

```
if (a) ;
```

## prints {"mode":"minify"}: code

```
if(a);
```

## prints {"mode":"copy"}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"replaceWith","args":["...b",{"node":"test"}]}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"replaceWith","args":["...b",{"node":"test"}]}]}}: visits

```
IfStatement[0,6] !replaceWith: javascript syntax: an IfStatement's test holds no SpreadElement
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"replaceWith","args":[[0],{"node":"test"}]}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"replaceWith","args":[[0],{"node":"test"}]}]}}: visits

```
IfStatement[0,6] !replaceWith: javascript syntax: an IfStatement's test holds no hole
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"replace","with":"b, c"}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"replace","with":"b, c"}]}}: visits

```
Identifier[3,4] !replace: javascript syntax: an IfStatement's test holds one node, not 2
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","b"]}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"insert","args":["after","b"]}]}}: visits

```
Identifier[3,4] !insert: javascript syntax: an IfStatement's test holds one node; replace it instead
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":[{"Field":"test"},"b"]}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":[{"Field":"test"},"b"]}]}}: visits

```
IfStatement[0,6] !insert: javascript syntax: an IfStatement's test holds a node already; replace it instead
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":[{"Field":"arguments"},"b"]}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":[{"Field":"arguments"},"b"]}]}}: visits

```
IfStatement[0,6] !insert: javascript syntax: an IfStatement has no field arguments
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":["inside","b"]}]}}: code

```
if(a);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["IfStatement"],"exit":false,"at":[{"type":"IfStatement","do":"insert","args":["inside","b"]}]}}: visits

```
IfStatement[0,6] !insert: javascript syntax: insert() takes "before", "after" or a Field, not inside
```

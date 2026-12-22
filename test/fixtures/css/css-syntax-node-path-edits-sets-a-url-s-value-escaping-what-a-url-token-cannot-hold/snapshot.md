## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,10|8,9] whitespace[10,11] url[11,17|15,16] whitespace[17,18] url[18,24|22,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="b" name[2,3] value[4,24]
      value[0]: Url[4,10] value="u" value[8,9]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Url[11,17] value="u" value[15,16]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Url[18,24] value="u" value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(u) url(u) url(u);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(u)url(u)url(u)}
```

## prints {"mode":"copy"}: code

```
a{b:url(u) url(u) url(u)}
```

## prints {"mode":"minify","visit":{"types":["Url"],"fields":["source"],"exit":false,"at":[{"type":"Url","index":0,"do":"setValue","args":["v"]},{"type":"Url","index":2,"do":"setValue","args":["a b(c)'\"\\d"]},{"type":"Url","index":4,"do":"setValue","args":["\n\u0001\té"]}]}}: code

```
a{b:url(v)url(a\ b\(c\)\'\"\\d)url(\a \1 \	\7f é)}
```

## prints {"mode":"minify","visit":{"types":["Url"],"fields":["source"],"exit":false,"at":[{"type":"Url","index":0,"do":"setValue","args":["v"]},{"type":"Url","index":2,"do":"setValue","args":["a b(c)'\"\\d"]},{"type":"Url","index":4,"do":"setValue","args":["\n\u0001\té"]}]}}: visits

```
Url[4,10] source="url(u)" !setValue
Url[11,17] source="url(u)" !setValue
Url[18,24] source="url(u)" !setValue
```

## prints {"mode":"minify","visit":{"types":["Url"],"exit":false,"at":[{"type":"Url","do":"setValue","args":["\u0000"]}]}}: code

```
a{b:url(u)url(u)url(u)}
```

## prints {"mode":"minify","visit":{"types":["Url"],"exit":false,"at":[{"type":"Url","do":"setValue","args":["\u0000"]}]}}: visits

```
Url[4,10] !setValue: css syntax: an Url holds no "\u0000"
Url[11,17] !setValue: css syntax: an Url holds no "\u0000"
Url[18,24] !setValue: css syntax: an Url holds no "\u0000"
```

## prints {"mode":"minify","visit":{"types":["Url"],"exit":false,"at":[{"type":"Url","do":"setValue","args":["\udc00"]}]}}: code

```
a{b:url(u)url(u)url(u)}
```

## prints {"mode":"minify","visit":{"types":["Url"],"exit":false,"at":[{"type":"Url","do":"setValue","args":["\udc00"]}]}}: visits

```
Url[4,10] !setValue: css syntax: an Url holds no "\udc00"
Url[11,17] !setValue: css syntax: an Url holds no "\udc00"
Url[18,24] !setValue: css syntax: an Url holds no "\udc00"
```

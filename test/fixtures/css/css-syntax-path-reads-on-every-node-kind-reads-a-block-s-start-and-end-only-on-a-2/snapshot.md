## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,10|8,9] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="b" name[2,3] value[4,10]
      value: Url[4,10] value="x" value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(x);
}

```

## prints {"mode":"minify"}: code

```
a{b:url(x)}
```

## prints {"visit":{"types":["Url"],"fields":["startOf:value","endOf:value"],"exit":false}}: visits

```
Url[4,10] startOf:value=8 endOf:value=9
```

## prints {"mode":"copy"}: code

```
a{b:url(x)}
```

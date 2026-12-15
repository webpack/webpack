## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,17] whitespace[17,18] url[18,40|22,39] semicolon[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,40] name="namespace" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,17] value="prefix"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Url[18,40] value="XML-namespace-URL" value[22,39]
```

## prints {"mode":"beautify"}: code

```
@namespace prefix url(XML-namespace-URL);

```

## prints {"mode":"minify"}: code

```
@namespace prefix url(XML-namespace-URL);
```

## prints {"mode":"copy"}: code

```
@namespace prefix url(XML-namespace-URL);
```

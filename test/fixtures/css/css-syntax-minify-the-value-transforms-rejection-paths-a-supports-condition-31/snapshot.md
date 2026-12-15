## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,25|19,24] ident[25,26] right-parenthesis[26,27] semicolon[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,27] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,27] name="layer" name[19,24]
      value: Ident[25,26] value="x"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) layer(x);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) layer(x);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) layer(x);
```

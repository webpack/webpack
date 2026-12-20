## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] ident[28,35] colon[35,36] ident[36,40] right-parenthesis[40,41] semicolon[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,41] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,41] name="supports" name[19,27]
      value[0]: Ident[28,35] value="display"
      value[1]: Colon[35,36] value=":"
      value[2]: Ident[36,40] value="grid"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports(display: grid);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(display:grid);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports(display:grid);
```

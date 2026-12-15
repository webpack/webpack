## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] ident[21,31] comma[31,32] whitespace[32,33] ident[33,35] semicolon[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,35] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Ident[21,31] value="projection"
    prelude[4]: Comma[31,32] value=","
    prelude[5]: Whitespace[32,33] value=" "
    prelude[6]: Ident[33,35] value="tv"
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") projection, tv;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) projection,tv;
```

## prints {"mode":"copy"}: code

```
@import url("a.css") projection, tv;
```

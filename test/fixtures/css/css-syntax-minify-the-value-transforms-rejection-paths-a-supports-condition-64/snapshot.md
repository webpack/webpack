## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,31|19,30] whitespace[31,32] ident[32,39] whitespace[39,40] colon[40,41] whitespace[41,42] ident[42,46] whitespace[46,47] right-parenthesis[47,48] semicolon[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,48] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,48] name="supports" name[19,30]
      value[0]: Whitespace[31,32] value=" "
      value[1]: Ident[32,39] value="display"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Colon[40,41] value=":"
      value[4]: Whitespace[41,42] value=" "
      value[5]: Ident[42,46] value="grid"
      value[6]: Whitespace[46,47] value=" "
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supp\6f rts(display: grid);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(display:grid);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supp\6f rts( display : grid );
```

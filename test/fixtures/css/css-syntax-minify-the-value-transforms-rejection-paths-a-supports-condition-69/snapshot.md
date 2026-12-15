## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] function[28,37|28,36] whitespace[37,38] delim[38,39] ident[39,40] whitespace[40,41] delim[41,42] whitespace[42,43] delim[43,44] ident[44,45] whitespace[45,46] right-parenthesis[46,47] right-parenthesis[47,48] semicolon[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,48] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,48] name="supports" name[19,27]
      value: Function[28,47] name="selector" name[28,36]
        value[0]: Whitespace[37,38] value=" "
        value[1]: Delim[38,39] value="."
        value[2]: Ident[39,40] value="a"
        value[3]: Whitespace[40,41] value=" "
        value[4]: Delim[41,42] value=">"
        value[5]: Whitespace[42,43] value=" "
        value[6]: Delim[43,44] value="."
        value[7]: Ident[44,45] value="b"
        value[8]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports(selector(.a > .b));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(selector(.a>.b));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports(selector( .a > .b ));
```

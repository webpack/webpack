## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,14] semicolon[14,15] whitespace[15,16] at-keyword[16,23|17,23] whitespace[23,24] url[24,38|28,37] whitespace[38,39] function[39,45|39,44] ident[45,50] right-parenthesis[50,51] semicolon[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: AtRule[0,14] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,14] value="default"
  rules[1]: AtRule[16,51] name="import" name[17,23]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: Url[24,38] value="theme.css" value[28,37]
    prelude[2]: Whitespace[38,39] value=" "
    prelude[3]: Function[39,51] name="layer" name[39,44]
      value: Ident[45,50] value="theme"
```

## prints {"mode":"beautify"}: code

```
@layer default;
@import url(theme.css) layer(theme);

```

## prints {"mode":"copy"}: code

```
@layer default;
@import url(theme.css) layer(theme);
```

## prints {"mode":"minify"}: code

```
@layer default;@import url(theme.css) layer(theme);
```

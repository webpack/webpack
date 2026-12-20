## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] left-parenthesis[19,20] ident[20,23] right-parenthesis[23,24] semicolon[24,25] at-keyword[25,38|26,38] whitespace[38,39] ident[39,42] whitespace[42,43] left-parenthesis[43,44] ident[44,53] colon[53,54] dimension[54,58|54,56|56,58]integer right-parenthesis[58,59] semicolon[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,24] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,24] value="("
      value: Ident[20,23] value="--m"
  rules[1]: AtRule[25,59] name="custom-media" name[26,38]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,42] value="--m"
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: SimpleBlock[43,59] value="("
      value[0]: Ident[44,53] value="max-width"
      value[1]: Colon[53,54] value=":"
      value[2]: Dimension[54,58] name="em" value=30 integer name[56,58] value[54,56]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) (--m);
@custom-media --m (max-width: 30em);

```

## prints {"mode":"minify"}: code

```
@import url(a.css) (--m);@custom-media --m (width<=30em);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@import url(a.css) (width<=30em);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) (--m);@custom-media --m (max-width:30em);
```

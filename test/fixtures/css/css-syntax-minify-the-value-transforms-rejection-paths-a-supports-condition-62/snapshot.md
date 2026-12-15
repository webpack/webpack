## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] dimension[29,33|29,31|31,33]integer right-parenthesis[33,34] semicolon[34,35] at-keyword[35,42|36,42] whitespace[42,43] url[43,53|47,52] whitespace[53,54] left-parenthesis[54,55] ident[55,58] right-parenthesis[58,59] semicolon[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,34] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--n"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,34] value="("
      value[0]: Ident[19,28] value="max-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Dimension[29,33] name="em" value=30 integer name[31,33] value[29,31]
  rules[1]: AtRule[35,59] name="import" name[36,42]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: Url[43,53] value="a.css" value[47,52]
    prelude[2]: Whitespace[53,54] value=" "
    prelude[3]: SimpleBlock[54,59] value="("
      value: Ident[55,58] value="--n"
```

## prints {"mode":"beautify"}: code

```
@custom-media --n (max-width: 30em);
@import url(a.css) (--n);

```

## prints {"mode":"minify"}: code

```
@custom-media --n (width<=30em);@import url(a.css) (--n);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@import url(a.css) (width<=30em);
```

## prints {"mode":"copy"}: code

```
@custom-media --n (max-width:30em);@import url(a.css) (--n);
```

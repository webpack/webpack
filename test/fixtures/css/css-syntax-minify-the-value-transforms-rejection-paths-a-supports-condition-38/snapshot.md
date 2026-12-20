## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,25|19,24] ident[25,28] right-parenthesis[28,29] whitespace[29,30] function[30,39|30,38] ident[39,46] colon[46,47] number[47,51]number right-parenthesis[51,52] whitespace[52,53] ident[53,56] whitespace[56,57] ident[57,60] whitespace[60,61] left-parenthesis[61,62] ident[62,71] colon[71,72] dimension[72,75|72,73|73,75]integer right-parenthesis[75,76] semicolon[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,76] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="A.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,29] name="layer" name[19,24]
      value: Ident[25,28] value="Foo"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: Function[30,52] name="supports" name[30,38]
      value[0]: Ident[39,46] value="opacity"
      value[1]: Colon[46,47] value=":"
      value[2]: Number[47,51] value=0.5 value[47,51]
    prelude[6]: Whitespace[52,53] value=" "
    prelude[7]: Ident[53,56] value="ALL"
    prelude[8]: Whitespace[56,57] value=" "
    prelude[9]: Ident[57,60] value="and"
    prelude[10]: Whitespace[60,61] value=" "
    prelude[11]: SimpleBlock[61,76] value="("
      value[0]: Ident[62,71] value="min-width"
      value[1]: Colon[71,72] value=":"
      value[2]: Dimension[72,75] name="px" value=1 integer name[73,75] value[72,73]
```

## prints {"mode":"beautify"}: code

```
@import url(A.css) layer(Foo) supports(opacity: 0.5) all and (min-width: 1px);

```

## prints {"mode":"minify"}: code

```
@import url(A.css) layer(Foo) supports(opacity:.5) (width>=1px);
```

## prints {"mode":"copy"}: code

```
@import url(A.css) layer(Foo) supports(opacity:0.50) ALL and (min-width:1px);
```

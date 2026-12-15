## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,24|18,23] ident[24,28] right-parenthesis[28,29] whitespace[29,30] function[30,39|30,38] ident[39,42] colon[42,43] number[43,44]integer right-parenthesis[44,45] whitespace[45,46] ident[46,52] whitespace[52,53] ident[53,56] whitespace[56,57] left-parenthesis[57,58] ident[58,67] colon[67,68] whitespace[68,69] dimension[69,74|69,72|72,74]integer right-parenthesis[74,75] semicolon[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,75] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,29] name="layer" name[18,23]
      value: Ident[24,28] value="name"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: Function[30,45] name="supports" name[30,38]
      value[0]: Ident[39,42] value="foo"
      value[1]: Colon[42,43] value=":"
      value[2]: Number[43,44] value=1 integer value[43,44]
    prelude[6]: Whitespace[45,46] value=" "
    prelude[7]: Ident[46,52] value="screen"
    prelude[8]: Whitespace[52,53] value=" "
    prelude[9]: Ident[53,56] value="and"
    prelude[10]: Whitespace[56,57] value=" "
    prelude[11]: SimpleBlock[57,75] value="("
      value[0]: Ident[58,67] value="min-width"
      value[1]: Colon[67,68] value=":"
      value[2]: Whitespace[68,69] value=" "
      value[3]: Dimension[69,74] name="px" value=100 integer name[72,74] value[69,72]
```

## prints {"mode":"beautify"}: code

```
@import url(test) layer(name) supports(foo: 1) screen and (min-width: 100px);

```

## prints {"mode":"minify"}: code

```
@import url(test) layer(name) supports(foo:1) screen and (width>=100px);
```

## prints {"mode":"copy"}: code

```
@import url(test) layer(name) supports(foo:1) screen and (min-width: 100px);
```

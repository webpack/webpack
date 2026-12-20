## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] whitespace[17,18] function[18,27|18,26] ident[27,34] colon[34,35] whitespace[35,36] ident[36,40] right-parenthesis[40,41] whitespace[41,42] ident[42,48] whitespace[48,49] ident[49,52] whitespace[52,53] left-parenthesis[53,54] ident[54,63] colon[63,64] whitespace[64,65] dimension[65,70|65,68|68,70]integer right-parenthesis[70,71] semicolon[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: AtRule[0,71] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,41] name="supports" name[18,26]
      value[0]: Ident[27,34] value="display"
      value[1]: Colon[34,35] value=":"
      value[2]: Whitespace[35,36] value=" "
      value[3]: Ident[36,40] value="flex"
    prelude[4]: Whitespace[41,42] value=" "
    prelude[5]: Ident[42,48] value="screen"
    prelude[6]: Whitespace[48,49] value=" "
    prelude[7]: Ident[49,52] value="and"
    prelude[8]: Whitespace[52,53] value=" "
    prelude[9]: SimpleBlock[53,71] value="("
      value[0]: Ident[54,63] value="max-width"
      value[1]: Colon[63,64] value=":"
      value[2]: Whitespace[64,65] value=" "
      value[3]: Dimension[65,70] name="px" value=400 integer name[68,70] value[65,68]
```

## prints {"mode":"beautify"}: code

```
@import "foo.css" supports(display: flex) screen and (max-width: 400px);

```

## prints {"mode":"minify"}: code

```
@import "foo.css" supports(display:flex) screen and (width<=400px);
```

## prints {"mode":"copy"}: code

```
@import 'foo.css' supports(display: flex) screen and (max-width: 400px);
```

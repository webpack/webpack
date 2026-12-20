## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,27|13,26] right-parenthesis[27,28] whitespace[28,29] ident[29,35] whitespace[35,36] ident[36,39] whitespace[39,40] left-parenthesis[40,41] ident[41,52] colon[52,53] ident[53,62] right-parenthesis[62,63] semicolon[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,63] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,28] name="url" name[8,11]
      value: String[12,27] value="landscape.css" value[13,26]
    prelude[2]: Whitespace[28,29] value=" "
    prelude[3]: Ident[29,35] value="screen"
    prelude[4]: Whitespace[35,36] value=" "
    prelude[5]: Ident[36,39] value="and"
    prelude[6]: Whitespace[39,40] value=" "
    prelude[7]: SimpleBlock[40,63] value="("
      value[0]: Ident[41,52] value="orientation"
      value[1]: Colon[52,53] value=":"
      value[2]: Ident[53,62] value="landscape"
```

## prints {"mode":"beautify"}: code

```
@import url("landscape.css") screen and (orientation: landscape);

```

## prints {"mode":"minify"}: code

```
@import url(landscape.css) screen and (orientation:landscape);
```

## prints {"mode":"copy"}: code

```
@import url('landscape.css') screen and (orientation:landscape);
```

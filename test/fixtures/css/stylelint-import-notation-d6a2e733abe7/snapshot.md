## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] right-parenthesis[21,22] whitespace[22,23] function[23,32|23,31] ident[32,39] colon[39,40] whitespace[40,41] ident[41,45] right-parenthesis[45,46] whitespace[46,47] ident[47,53] whitespace[53,54] ident[54,57] whitespace[57,58] left-parenthesis[58,59] ident[59,68] colon[68,69] whitespace[69,70] dimension[70,75|70,73|73,75]integer right-parenthesis[75,76] semicolon[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,76] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,22] name="url" name[8,11]
      value: String[12,21] value="foo.css" value[13,20]
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Function[23,46] name="supports" name[23,31]
      value[0]: Ident[32,39] value="display"
      value[1]: Colon[39,40] value=":"
      value[2]: Whitespace[40,41] value=" "
      value[3]: Ident[41,45] value="flex"
    prelude[4]: Whitespace[46,47] value=" "
    prelude[5]: Ident[47,53] value="screen"
    prelude[6]: Whitespace[53,54] value=" "
    prelude[7]: Ident[54,57] value="and"
    prelude[8]: Whitespace[57,58] value=" "
    prelude[9]: SimpleBlock[58,76] value="("
      value[0]: Ident[59,68] value="max-width"
      value[1]: Colon[68,69] value=":"
      value[2]: Whitespace[69,70] value=" "
      value[3]: Dimension[70,75] name="px" value=400 integer name[73,75] value[70,73]
```

## prints {"mode":"beautify"}: code

```
@import url("foo.css") supports(display: flex) screen and (max-width: 400px);

```

## prints {"mode":"minify"}: code

```
@import url(foo.css) supports(display:flex) screen and (width<=400px);
```

## prints {"mode":"copy"}: code

```
@import url("foo.css") supports(display: flex) screen and (max-width: 400px);
```

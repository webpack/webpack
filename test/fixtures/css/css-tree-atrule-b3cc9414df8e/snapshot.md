## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,14|9,13] whitespace[14,15] ident[15,18] comma[18,19] whitespace[19,20] ident[20,26] whitespace[26,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32] ident[32,41] colon[41,42] whitespace[42,43] dimension[43,48|43,46|46,48]integer right-parenthesis[48,49] semicolon[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,49] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,14] value="test" value[9,13]
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,18] value="all"
    prelude[4]: Comma[18,19] value=","
    prelude[5]: Whitespace[19,20] value=" "
    prelude[6]: Ident[20,26] value="screen"
    prelude[7]: Whitespace[26,27] value=" "
    prelude[8]: Ident[27,30] value="and"
    prelude[9]: Whitespace[30,31] value=" "
    prelude[10]: SimpleBlock[31,49] value="("
      value[0]: Ident[32,41] value="min-width"
      value[1]: Colon[41,42] value=":"
      value[2]: Whitespace[42,43] value=" "
      value[3]: Dimension[43,48] name="px" value=600 integer name[46,48] value[43,46]
```

## prints {"mode":"beautify"}: code

```
@import "test" all, screen and (min-width: 600px);

```

## prints {"mode":"minify"}: code

```
@import "test" all,screen and (width>=600px);
```

## prints {"mode":"copy"}: code

```
@import 'test' all, screen and (min-width: 600px);
```

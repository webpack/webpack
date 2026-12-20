## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,39|13,38] right-parenthesis[39,40] whitespace[40,41] ident[41,47] whitespace[47,48] ident[48,51] whitespace[51,52] left-parenthesis[52,53] ident[53,62] colon[62,63] whitespace[63,64] dimension[64,69|64,67|67,69]integer right-parenthesis[69,70] semicolon[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: AtRule[0,70] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,40] name="url" name[8,11]
      value: String[12,39] value="//www.example.org/foo.css" value[13,38]
    prelude[2]: Whitespace[40,41] value=" "
    prelude[3]: Ident[41,47] value="screen"
    prelude[4]: Whitespace[47,48] value=" "
    prelude[5]: Ident[48,51] value="and"
    prelude[6]: Whitespace[51,52] value=" "
    prelude[7]: SimpleBlock[52,70] value="("
      value[0]: Ident[53,62] value="min-width"
      value[1]: Colon[62,63] value=":"
      value[2]: Whitespace[63,64] value=" "
      value[3]: Dimension[64,69] name="px" value=768 integer name[67,69] value[64,67]
```

## prints {"mode":"beautify"}: code

```
@import url("//www.example.org/foo.css") screen and (min-width: 768px);

```

## prints {"mode":"minify"}: code

```
@import url(//www.example.org/foo.css) screen and (width>=768px);
```

## prints {"mode":"copy"}: code

```
@import url("//www.example.org/foo.css") screen and (min-width: 768px);
```

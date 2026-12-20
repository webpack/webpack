## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,27|18,26] ident[27,30] whitespace[30,31] left-parenthesis[31,32] ident[32,35] colon[35,36] number[36,37]integer right-parenthesis[37,38] right-parenthesis[38,39] semicolon[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,39] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,39] name="supports" name[18,26]
      value[0]: Ident[27,30] value="not"
      value[1]: Whitespace[30,31] value=" "
      value[2]: SimpleBlock[31,38] value="("
        value[0]: Ident[32,35] value="foo"
        value[1]: Colon[35,36] value=":"
        value[2]: Number[36,37] value=1 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
@import url(test) supports(not (foo: 1));

```

## prints {"mode":"minify"}: code

```
@import url(test) supports(not (foo:1));
```

## prints {"mode":"copy"}: code

```
@import url(test) supports(not (foo:1));
```

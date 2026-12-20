## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,27|18,26] ident[27,30] colon[30,31] number[31,32]integer right-parenthesis[32,33] semicolon[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,33] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,33] name="supports" name[18,26]
      value[0]: Ident[27,30] value="foo"
      value[1]: Colon[30,31] value=":"
      value[2]: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
@import url(test) supports(foo: 1);

```

## prints {"mode":"minify"}: code

```
@import url(test) supports(foo:1);
```

## prints {"mode":"copy"}: code

```
@import url(test) supports(foo:1);
```

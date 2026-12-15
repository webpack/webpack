## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,24|18,23] ident[24,28] right-parenthesis[28,29] whitespace[29,30] function[30,39|30,38] ident[39,42] colon[42,43] number[43,44]integer right-parenthesis[44,45] semicolon[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,45] name="import" name[1,7]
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
```

## prints {"mode":"beautify"}: code

```
@import url(test) layer(name) supports(foo: 1);

```

## prints {"mode":"minify"}: code

```
@import url(test) layer(name) supports(foo:1);
```

## prints {"mode":"copy"}: code

```
@import url(test) layer(name) supports(foo:1);
```

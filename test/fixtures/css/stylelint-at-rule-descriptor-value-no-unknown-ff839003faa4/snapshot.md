## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] at-keyword[13,22|14,22] whitespace[22,23] left-parenthesis[23,24] ident[24,27] colon[27,28] whitespace[28,29] number[29,30]integer right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,49] colon[49,50] whitespace[50,51] ident[51,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="font-face" name[1,10] block[11,58]
    prelude: Whitespace[10,11] value=" "
    rules: AtRule[13,56] name="supports" name[14,22] block[32,56]
      prelude[0]: Whitespace[22,23] value=" "
      prelude[1]: SimpleBlock[23,31] value="("
        value[0]: Ident[24,27] value="foo"
        value[1]: Colon[27,28] value=":"
        value[2]: Whitespace[28,29] value=" "
        value[3]: Number[29,30] value=0 integer value[29,30]
      prelude[2]: Whitespace[31,32] value=" "
      declarations: Declaration[34,55] name="ascent-override" name[34,49] value[51,54]
        value: Ident[51,54] value="baz"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  @supports (foo: 0) {
    ascent-override: baz;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-face{@supports(foo:0){ascent-override:baz}}
```

## prints {"mode":"copy"}: code

```
@font-face { @supports (foo: 0) { ascent-override: baz } }
```

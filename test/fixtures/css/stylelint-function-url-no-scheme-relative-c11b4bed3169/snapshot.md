## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] string[26,31|27,30] semicolon[31,32] whitespace[32,33] ident[33,36] colon[36,37] whitespace[37,38] function[38,42|38,41] string[42,60|43,59] right-parenthesis[60,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="font-face" name[1,10] block[11,64]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,31] name="font-family" name[13,24] value[26,31]
      value: String[26,31] value="foo" value[27,30]
    declarations[1]: Declaration[33,61] name="src" name[33,36] value[38,61]
      value: Function[38,61] name="url" name[38,41]
        value: String[42,60] value="/path/to/foo.ttf" value[43,59]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "foo";
  src: url("/path/to/foo.ttf");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:foo;src:url(/path/to/foo.ttf)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: 'foo'; src: url('/path/to/foo.ttf'); }
```

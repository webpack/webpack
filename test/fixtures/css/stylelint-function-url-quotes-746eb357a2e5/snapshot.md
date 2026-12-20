## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] string[26,31|27,30] semicolon[31,32] whitespace[32,33] ident[33,36] colon[36,37] whitespace[37,38] function[38,42|38,41] whitespace[42,43] string[43,52|44,51] whitespace[52,53] right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="font-face" name[1,10] block[11,57]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,31] name="font-family" name[13,24] value[26,31]
      value: String[26,31] value="foo" value[27,30]
    declarations[1]: Declaration[33,54] name="src" name[33,36] value[38,54]
      value: Function[38,54] name="url" name[38,41]
        value[0]: Whitespace[42,43] value=" "
        value[1]: String[43,52] value="foo.ttf" value[44,51]
        value[2]: Whitespace[52,53] value=" "
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "foo";
  src: url("foo.ttf");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:foo;src:url(foo.ttf)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: 'foo'; src: url( 'foo.ttf' ); }
```

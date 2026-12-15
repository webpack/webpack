## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] at-keyword[22,31|23,31] whitespace[31,32] left-parenthesis[32,33] ident[33,36] colon[36,37] whitespace[37,38] number[38,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,46] colon[46,47] whitespace[47,48] number[48,49]integer whitespace[49,50] right-curly-bracket[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="position-try" name[1,13] block[20,53]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,19] value="--foo"
    prelude[2]: Whitespace[19,20] value=" "
    rules: AtRule[22,51] name="supports" name[23,31] block[41,51]
      prelude[0]: Whitespace[31,32] value=" "
      prelude[1]: SimpleBlock[32,40] value="("
        value[0]: Ident[33,36] value="bar"
        value[1]: Colon[36,37] value=":"
        value[2]: Whitespace[37,38] value=" "
        value[3]: Number[38,39] value=0 integer value[38,39]
      prelude[2]: Whitespace[40,41] value=" "
      declarations: Declaration[43,50] name="bar" name[43,46] value[48,49]
        value: Number[48,49] value=0 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@position-try --foo {
  @supports (bar: 0) {
    bar: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@position-try --foo{@supports(bar:0){bar:0}}
```

## prints {"mode":"copy"}: code

```
@position-try --foo { @supports (bar: 0) { bar: 0 } }
```

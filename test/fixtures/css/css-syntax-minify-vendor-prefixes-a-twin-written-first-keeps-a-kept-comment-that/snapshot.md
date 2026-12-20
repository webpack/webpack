## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] comment[35,48|37,46|35,37]/* at-keyword[48,58|49,58] whitespace[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,63] left-curly-bracket[63,64] ident[64,71] colon[71,72] number[72,73]integer right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: AtRule[0,35] name="-webkit-keyframes" name[1,18] block[20,35]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="s"
    rules: QualifiedRule[21,34] block[23,34]
      prelude: Ident[21,23] value="to"
      declarations: Declaration[24,33] name="opacity" name[24,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
  rules[1]: AtRule[48,75] name="keyframes" name[49,58] block[60,75]
    prelude[0]: Whitespace[58,59] value=" "
    prelude[1]: Ident[59,60] value="s"
    rules: QualifiedRule[61,74] block[63,74]
      prelude: Ident[61,63] value="to"
      declarations: Declaration[64,73] name="opacity" name[64,71] value[72,73]
        value: Number[72,73] value=1 integer value[72,73]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes s {
  to {
    opacity: 1;
  }
} /*! banner */
@keyframes s {
  to {
    opacity: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes s{to{opacity:1}}/*! banner */@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
/*! banner */@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes s{to{opacity:1}}/*! banner */@keyframes s{to{opacity:1}}
```

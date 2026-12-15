## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] at-keyword[35,48|36,48] whitespace[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,53] left-curly-bracket[53,54] ident[54,61] colon[61,62] number[62,63]integer right-curly-bracket[63,64] right-curly-bracket[64,65] at-keyword[65,75|66,75] whitespace[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,80] left-curly-bracket[80,81] ident[81,88] colon[88,89] number[89,90]integer right-curly-bracket[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules[0]: AtRule[0,35] name="-webkit-keyframes" name[1,18] block[20,35]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="s"
    rules: QualifiedRule[21,34] block[23,34]
      prelude: Ident[21,23] value="to"
      declarations: Declaration[24,33] name="opacity" name[24,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
  rules[1]: AtRule[35,65] name="-o-keyframes" name[36,48] block[50,65]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: Ident[49,50] value="s"
    rules: QualifiedRule[51,64] block[53,64]
      prelude: Ident[51,53] value="to"
      declarations: Declaration[54,63] name="opacity" name[54,61] value[62,63]
        value: Number[62,63] value=1 integer value[62,63]
  rules[2]: AtRule[65,92] name="keyframes" name[66,75] block[77,92]
    prelude[0]: Whitespace[75,76] value=" "
    prelude[1]: Ident[76,77] value="s"
    rules: QualifiedRule[78,91] block[80,91]
      prelude: Ident[78,80] value="to"
      declarations: Declaration[81,90] name="opacity" name[81,88] value[89,90]
        value: Number[89,90] value=1 integer value[89,90]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes s {
  to {
    opacity: 1;
  }
}
@-o-keyframes s {
  to {
    opacity: 1;
  }
}
@keyframes s {
  to {
    opacity: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes s{to{opacity:1}}@-o-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes s{to{opacity:1}}@-o-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

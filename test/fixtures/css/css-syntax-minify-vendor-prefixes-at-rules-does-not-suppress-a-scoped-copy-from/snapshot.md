## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] at-keyword[35,41|36,41] whitespace[41,42] ident[42,48] left-curly-bracket[48,49] at-keyword[49,59|50,59] whitespace[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,64] left-curly-bracket[64,65] ident[65,72] colon[72,73] number[73,75]number right-curly-bracket[75,76] right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: AtRule[0,35] name="-webkit-keyframes" name[1,18] block[20,35]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="s"
    rules: QualifiedRule[21,34] block[23,34]
      prelude: Ident[21,23] value="to"
      declarations: Declaration[24,33] name="opacity" name[24,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
  rules[1]: AtRule[35,78] name="media" name[36,41] block[48,78]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Ident[42,48] value="screen"
    rules: AtRule[49,77] name="keyframes" name[50,59] block[61,77]
      prelude[0]: Whitespace[59,60] value=" "
      prelude[1]: Ident[60,61] value="s"
      rules: QualifiedRule[62,76] block[64,76]
        prelude: Ident[62,64] value="to"
        declarations: Declaration[65,75] name="opacity" name[65,72] value[73,75]
          value: Number[73,75] value=0.3 value[73,75]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes s {
  to {
    opacity: 1;
  }
}
@media screen {
  @keyframes s {
    to {
      opacity: 0.3;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes s{to{opacity:1}}@media screen{@keyframes s{to{opacity:.3}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@-webkit-keyframes s{to{opacity:1}}@media screen{@-webkit-keyframes s{to{opacity:.3}}@keyframes s{to{opacity:.3}}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes s{to{opacity:1}}@media screen{@keyframes s{to{opacity:.3}}}
```

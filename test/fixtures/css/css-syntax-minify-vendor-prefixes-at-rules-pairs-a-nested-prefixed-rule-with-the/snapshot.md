## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] at-keyword[14,24|15,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,29] left-curly-bracket[29,30] ident[30,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] right-curly-bracket[40,41] at-keyword[41,59|42,59] whitespace[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,64] left-curly-bracket[64,65] ident[65,72] colon[72,73] number[73,74]integer right-curly-bracket[74,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[13,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: AtRule[14,41] name="keyframes" name[15,24] block[26,41]
      prelude[0]: Whitespace[24,25] value=" "
      prelude[1]: Ident[25,26] value="s"
      rules: QualifiedRule[27,40] block[29,40]
        prelude: Ident[27,29] value="to"
        declarations: Declaration[30,39] name="opacity" name[30,37] value[38,39]
          value: Number[38,39] value=1 integer value[38,39]
    rules[1]: AtRule[41,76] name="-webkit-keyframes" name[42,59] block[61,76]
      prelude[0]: Whitespace[59,60] value=" "
      prelude[1]: Ident[60,61] value="s"
      rules: QualifiedRule[62,75] block[64,75]
        prelude: Ident[62,64] value="to"
        declarations: Declaration[65,74] name="opacity" name[65,72] value[73,74]
          value: Number[73,74] value=1 integer value[73,74]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  @keyframes s {
    to {
      opacity: 1;
    }
  }
  @-webkit-keyframes s {
    to {
      opacity: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{@keyframes s{to{opacity:1}}@-webkit-keyframes s{to{opacity:1}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{@keyframes s{to{opacity:1}}}
```

## prints {"mode":"copy"}: code

```
@media screen{@keyframes s{to{opacity:1}}@-webkit-keyframes s{to{opacity:1}}}
```

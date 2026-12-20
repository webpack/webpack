## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] at-keyword[14,32|15,32] whitespace[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,37] left-curly-bracket[37,38] ident[38,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] at-keyword[49,59|50,59] whitespace[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,64] left-curly-bracket[64,65] ident[65,72] colon[72,73] number[73,74]integer right-curly-bracket[74,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[13,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: AtRule[14,49] name="-webkit-keyframes" name[15,32] block[34,49]
      prelude[0]: Whitespace[32,33] value=" "
      prelude[1]: Ident[33,34] value="s"
      rules: QualifiedRule[35,48] block[37,48]
        prelude: Ident[35,37] value="to"
        declarations: Declaration[38,47] name="opacity" name[38,45] value[46,47]
          value: Number[46,47] value=1 integer value[46,47]
    rules[1]: AtRule[49,76] name="keyframes" name[50,59] block[61,76]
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
  @-webkit-keyframes s {
    to {
      opacity: 1;
    }
  }
  @keyframes s {
    to {
      opacity: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{@keyframes s{to{opacity:1}}}
```

## prints {"mode":"copy"}: code

```
@media screen{@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}}
```

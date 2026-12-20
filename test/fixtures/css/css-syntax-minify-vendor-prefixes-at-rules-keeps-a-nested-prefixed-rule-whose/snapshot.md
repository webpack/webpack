## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] at-keyword[14,32|15,32] whitespace[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,37] left-curly-bracket[37,38] ident[38,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] at-keyword[50,60|51,60] whitespace[60,61] ident[61,62] left-curly-bracket[62,63] ident[63,65] left-curly-bracket[65,66] ident[66,73] colon[73,74] number[74,75]integer right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules[0]: AtRule[0,50] name="media" name[1,6] block[13,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: AtRule[14,49] name="-webkit-keyframes" name[15,32] block[34,49]
      prelude[0]: Whitespace[32,33] value=" "
      prelude[1]: Ident[33,34] value="s"
      rules: QualifiedRule[35,48] block[37,48]
        prelude: Ident[35,37] value="to"
        declarations: Declaration[38,47] name="opacity" name[38,45] value[46,47]
          value: Number[46,47] value=1 integer value[46,47]
  rules[1]: AtRule[50,77] name="keyframes" name[51,60] block[62,77]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Ident[61,62] value="s"
    rules: QualifiedRule[63,76] block[65,76]
      prelude: Ident[63,65] value="to"
      declarations: Declaration[66,75] name="opacity" name[66,73] value[74,75]
        value: Number[74,75] value=1 integer value[74,75]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  @-webkit-keyframes s {
    to {
      opacity: 1;
    }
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
@media screen{@-webkit-keyframes s{to{opacity:1}}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{@-webkit-keyframes s{to{opacity:1}}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@media screen{@-webkit-keyframes s{to{opacity:1}}}@keyframes s{to{opacity:1}}
```

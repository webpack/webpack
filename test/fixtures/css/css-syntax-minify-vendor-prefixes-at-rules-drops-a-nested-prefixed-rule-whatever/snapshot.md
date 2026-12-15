## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] at-keyword[14,32|15,32] whitespace[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,37] left-curly-bracket[37,38] ident[38,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] ident[57,60] right-curly-bracket[60,61] at-keyword[61,71|62,71] whitespace[71,72] ident[72,73] left-curly-bracket[73,74] ident[74,76] left-curly-bracket[76,77] ident[77,84] colon[84,85] number[85,86]integer right-curly-bracket[86,87] right-curly-bracket[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: AtRule[0,89] name="media" name[1,6] block[13,89]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: AtRule[14,49] name="-webkit-keyframes" name[15,32] block[34,49]
      prelude[0]: Whitespace[32,33] value=" "
      prelude[1]: Ident[33,34] value="s"
      rules: QualifiedRule[35,48] block[37,48]
        prelude: Ident[35,37] value="to"
        declarations: Declaration[38,47] name="opacity" name[38,45] value[46,47]
          value: Number[46,47] value=1 integer value[46,47]
    rules[1]: QualifiedRule[49,61] block[50,61]
      prelude: Ident[49,50] value="a"
      declarations: Declaration[51,60] name="color" name[51,56] value[57,60]
        value: Ident[57,60] value="red"
    rules[2]: AtRule[61,88] name="keyframes" name[62,71] block[73,88]
      prelude[0]: Whitespace[71,72] value=" "
      prelude[1]: Ident[72,73] value="s"
      rules: QualifiedRule[74,87] block[76,87]
        prelude: Ident[74,76] value="to"
        declarations: Declaration[77,86] name="opacity" name[77,84] value[85,86]
          value: Number[85,86] value=1 integer value[85,86]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  @-webkit-keyframes s {
    to {
      opacity: 1;
    }
  }
  a {
    color: red;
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
@media screen{@-webkit-keyframes s{to{opacity:1}}a{color:red}@keyframes s{to{opacity:1}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{a{color:red}@keyframes s{to{opacity:1}}}
```

## prints {"mode":"copy"}: code

```
@media screen{@-webkit-keyframes s{to{opacity:1}}a{color:red}@keyframes s{to{opacity:1}}}
```

## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] at-keyword[47,57|48,57] whitespace[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,62] left-curly-bracket[62,63] ident[63,70] colon[70,71] number[71,72]integer right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: AtRule[0,35] name="-webkit-keyframes" name[1,18] block[20,35]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="s"
    rules: QualifiedRule[21,34] block[23,34]
      prelude: Ident[21,23] value="to"
      declarations: Declaration[24,33] name="opacity" name[24,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
  rules[1]: QualifiedRule[35,47] block[36,47]
    prelude: Ident[35,36] value="a"
    declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
      value: Ident[43,46] value="red"
  rules[2]: AtRule[47,74] name="keyframes" name[48,57] block[59,74]
    prelude[0]: Whitespace[57,58] value=" "
    prelude[1]: Ident[58,59] value="s"
    rules: QualifiedRule[60,73] block[62,73]
      prelude: Ident[60,62] value="to"
      declarations: Declaration[63,72] name="opacity" name[63,70] value[71,72]
        value: Number[71,72] value=1 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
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

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes s{to{opacity:1}}a{color:red}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{color:red}@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes s{to{opacity:1}}a{color:red}@keyframes s{to{opacity:1}}
```

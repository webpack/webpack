## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] at-keyword[54,64|55,64] whitespace[64,65] ident[65,66] left-curly-bracket[66,67] ident[67,69] left-curly-bracket[69,70] ident[70,77] colon[77,78] number[78,79]integer right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules[0]: AtRule[0,27] name="media" name[1,6] block[13,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,26] block[15,26]
      prelude: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: AtRule[27,54] name="media" name[28,33] block[40,54]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,40] value="screen"
    rules: QualifiedRule[41,53] block[42,53]
      prelude: Ident[41,42] value="b"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
  rules[2]: AtRule[54,81] name="keyframes" name[55,64] block[66,81]
    prelude[0]: Whitespace[64,65] value=" "
    prelude[1]: Ident[65,66] value="s"
    rules: QualifiedRule[67,80] block[69,80]
      prelude: Ident[67,69] value="to"
      declarations: Declaration[70,79] name="opacity" name[70,77] value[78,79]
        value: Number[78,79] value=1 integer value[78,79]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  a {
    color: red;
  }
}
@media screen {
  b {
    color: red;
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
@media screen{a,b{color:red}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@media screen{a,b{color:red}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@media screen{a{color:red}}@media screen{b{color:red}}@keyframes s{to{opacity:1}}
```

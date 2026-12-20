## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] at-keyword[42,55|43,55] whitespace[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,62] left-curly-bracket[62,63] ident[63,70] colon[70,71] number[71,72]integer right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: AtRule[0,30] name="keyframes" name[1,13] block[15,30]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,15] value="k"
    rules: QualifiedRule[16,29] block[18,29]
      prelude: Ident[16,18] value="to"
      declarations: Declaration[19,28] name="opacity" name[19,26] value[27,28]
        value: Number[27,28] value=1 integer value[27,28]
  rules[1]: QualifiedRule[30,42] block[32,42]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="b"
    declarations: Declaration[33,41] name="margin" name[33,39] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
  rules[2]: AtRule[42,74] name="keyframes" name[43,55] block[57,74]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: Ident[56,57] value="k"
    rules: QualifiedRule[58,73] block[62,73]
      prelude: Ident[58,62] value="from"
      declarations: Declaration[63,72] name="opacity" name[63,70] value[71,72]
        value: Number[71,72] value=0 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
@\6b eyframes k {
  to {
    opacity: 1;
  }
}
.b {
  margin: 0;
}
@\6b eyframes k {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{to{opacity:1}}.b{margin:0}@keyframes k{0%{opacity:0}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@keyframes k{to{opacity:1}}.b{margin:0}@keyframes k{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@\6b eyframes k{to{opacity:1}}.b{margin:0}@\6b eyframes k{from{opacity:0}}
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] at-keyword[39,49|40,49] whitespace[49,50] ident[50,51] left-curly-bracket[51,52] ident[52,56] left-curly-bracket[56,57] ident[57,64] colon[64,65] number[65,66]integer right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,27] name="keyframes" name[1,10] block[12,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,26] block[15,26]
      prelude: Ident[13,15] value="to"
      declarations: Declaration[16,25] name="opacity" name[16,23] value[24,25]
        value: Number[24,25] value=1 integer value[24,25]
  rules[1]: QualifiedRule[27,39] block[29,39]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="b"
    declarations: Declaration[30,38] name="margin" name[30,36] value[37,38]
      value: Number[37,38] value=0 integer value[37,38]
  rules[2]: AtRule[39,68] name="keyframes" name[40,49] block[51,68]
    prelude[0]: Whitespace[49,50] value=" "
    prelude[1]: Ident[50,51] value="k"
    rules: QualifiedRule[52,67] block[56,67]
      prelude: Ident[52,56] value="from"
      declarations: Declaration[57,66] name="opacity" name[57,64] value[65,66]
        value: Number[65,66] value=0 integer value[65,66]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  to {
    opacity: 1;
  }
}
.b {
  margin: 0;
}
@keyframes k {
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
@keyframes k{to{opacity:1}}.b{margin:0}@keyframes k{from{opacity:0}}
```

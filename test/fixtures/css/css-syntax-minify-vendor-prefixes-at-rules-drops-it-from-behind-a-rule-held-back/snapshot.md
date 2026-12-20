## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] at-keyword[8,26|9,26] whitespace[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,31] left-curly-bracket[31,32] ident[32,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] right-curly-bracket[42,43] at-keyword[43,53|44,53] whitespace[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,58] left-curly-bracket[58,59] ident[59,66] colon[66,67] number[67,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="i"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: AtRule[8,43] name="-webkit-keyframes" name[9,26] block[28,43]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: Ident[27,28] value="s"
    rules: QualifiedRule[29,42] block[31,42]
      prelude: Ident[29,31] value="to"
      declarations: Declaration[32,41] name="opacity" name[32,39] value[40,41]
        value: Number[40,41] value=1 integer value[40,41]
  rules[2]: AtRule[43,70] name="keyframes" name[44,53] block[55,70]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,55] value="s"
    rules: QualifiedRule[56,69] block[58,69]
      prelude: Ident[56,58] value="to"
      declarations: Declaration[59,68] name="opacity" name[59,66] value[67,68]
        value: Number[67,68] value=1 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
i {
  top: 0;
}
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

```

## prints {"mode":"minify"}: code

```
i{top:0}@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
i{top:0}@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
i{top:0}@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

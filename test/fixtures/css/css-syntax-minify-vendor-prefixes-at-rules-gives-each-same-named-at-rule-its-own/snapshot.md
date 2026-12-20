## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,37|28,37] whitespace[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,42] left-curly-bracket[42,43] ident[43,50] colon[50,51] number[51,53]number right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,27] name="keyframes" name[1,10] block[12,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="s"
    rules: QualifiedRule[13,26] block[15,26]
      prelude: Ident[13,15] value="to"
      declarations: Declaration[16,25] name="opacity" name[16,23] value[24,25]
        value: Number[24,25] value=1 integer value[24,25]
  rules[1]: AtRule[27,55] name="keyframes" name[28,37] block[39,55]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,39] value="s"
    rules: QualifiedRule[40,54] block[42,54]
      prelude: Ident[40,42] value="to"
      declarations: Declaration[43,53] name="opacity" name[43,50] value[51,53]
        value: Number[51,53] value=0.5 value[51,53]
```

## prints {"mode":"beautify"}: code

```
@keyframes s {
  to {
    opacity: 1;
  }
}
@keyframes s {
  to {
    opacity: 0.5;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes s{to{opacity:1}}@keyframes s{to{opacity:.5}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}@-webkit-keyframes s{to{opacity:.5}}@keyframes s{to{opacity:.5}}
```

## prints {"mode":"copy"}: code

```
@keyframes s{to{opacity:1}}@keyframes s{to{opacity:.5}}
```

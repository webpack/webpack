## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] at-keyword[27,45|28,45] whitespace[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,50] left-curly-bracket[50,51] ident[51,58] colon[58,59] number[59,60]integer right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,27] name="keyframes" name[1,10] block[12,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="s"
    rules: QualifiedRule[13,26] block[15,26]
      prelude: Ident[13,15] value="to"
      declarations: Declaration[16,25] name="opacity" name[16,23] value[24,25]
        value: Number[24,25] value=1 integer value[24,25]
  rules[1]: AtRule[27,62] name="-webkit-keyframes" name[28,45] block[47,62]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Ident[46,47] value="s"
    rules: QualifiedRule[48,61] block[50,61]
      prelude: Ident[48,50] value="to"
      declarations: Declaration[51,60] name="opacity" name[51,58] value[59,60]
        value: Number[59,60] value=1 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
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

```

## prints {"mode":"minify"}: code

```
@keyframes s{to{opacity:1}}@-webkit-keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@keyframes s{to{opacity:1}}@-webkit-keyframes s{to{opacity:1}}
```

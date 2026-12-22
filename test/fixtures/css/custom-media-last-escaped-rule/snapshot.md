## tokenizes: tokens

```
length 923, sha256 f5b33cfcf3ef70f0
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] delim[11,12] ident[12,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] delim[19,20] iden
…
85,86] ident[86,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] colon[99,100] whitespace[100,101] ident[101,105] whitespace[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
length 1328, sha256 2784ec576374f6d4
Stylesheet[0,107]
  rules[0]: AtRule[0,43] name="media" name[1,6] block[17,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value: Ident[8,15] value="--n
…
relude[1]: Ident[86,91] value="other"
    prelude[2]: Whitespace[91,92] value=" "
    declarations: Declaration[94,106] name="color" name[94,99] value[101,105]
      value: Ident[101,105] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media (--n�ame) {
  .notice {
    color: red;
  }
}
@c\75 stom-media --n�ame (width < 30em);
.other {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
@media (--n�ame){.notice{color:red}}@custom-media --n�ame (width<30em);.other{color:blue}
```

## prints {"mode":"copy"}: code

```
@media (--n\u0000ame) { .notice { color: red } } @c\\75 stom-media --n\u0000ame (width < 30em); .other { color: blue }
```

## prints {"mode":"minify","transforms":{"customMedia":true}}: code

```
@media (width<30em){.notice{color:red}}@custom-media --n�ame (width<30em);.other{color:blue}
```

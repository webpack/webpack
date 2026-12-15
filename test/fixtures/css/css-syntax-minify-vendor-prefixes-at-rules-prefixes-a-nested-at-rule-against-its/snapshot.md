## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] at-keyword[14,24|15,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,29] left-curly-bracket[29,30] ident[30,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[13,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: AtRule[14,41] name="keyframes" name[15,24] block[26,41]
      prelude[0]: Whitespace[24,25] value=" "
      prelude[1]: Ident[25,26] value="s"
      rules: QualifiedRule[27,40] block[29,40]
        prelude: Ident[27,29] value="to"
        declarations: Declaration[30,39] name="opacity" name[30,37] value[38,39]
          value: Number[38,39] value=1 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  @keyframes s {
    to {
      opacity: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{@keyframes s{to{opacity:1}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@media screen{@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}}
```

## prints {"mode":"copy"}: code

```
@media screen{@keyframes s{to{opacity:1}}}
```

## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] percentage[21,23|21,22]integer comma[23,24] whitespace[24,25] ident[25,29] whitespace[29,30] percentage[30,36|30,35]number whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="keyframes" name[1,10] block[13,41]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="a"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,39] block[37,39]
      prelude[0]: Ident[15,20] value="entry"
      prelude[1]: Whitespace[20,21] value=" "
      prelude[2]: Percentage[21,23] value=0 integer value[21,22]
      prelude[3]: Comma[23,24] value=","
      prelude[4]: Whitespace[24,25] value=" "
      prelude[5]: Ident[25,29] value="exit"
      prelude[6]: Whitespace[29,30] value=" "
      prelude[7]: Percentage[30,36] value=48.59 value[30,35]
      prelude[8]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes a {
  entry 0%,
  exit 48.59% {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes a{}
```

## prints {"mode":"copy"}: code

```
@keyframes a { entry 0%, exit 48.59% {} }
```

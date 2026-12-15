## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] percentage[19,21|19,20]integer comma[21,22] whitespace[22,23] percentage[23,30|23,29]number comma[30,31] whitespace[31,32] percentage[32,36|32,35]integer whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[17,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,16] value="keyframes"
    prelude[2]: Whitespace[16,17] value=" "
    rules: QualifiedRule[19,39] block[37,39]
      prelude[0]: Percentage[19,21] value=0 integer value[19,20]
      prelude[1]: Comma[21,22] value=","
      prelude[2]: Whitespace[22,23] value=" "
      prelude[3]: Percentage[23,30] value=50.001 value[23,29]
      prelude[4]: Comma[30,31] value=","
      prelude[5]: Whitespace[31,32] value=" "
      prelude[6]: Percentage[32,36] value=100 integer value[32,35]
      prelude[7]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
@media keyframes {
  0%,
  50.001%,
  100% {
  }
}

```

## prints {"mode":"copy"}: code

```
@media keyframes { 0%, 50.001%, 100% {} }
```

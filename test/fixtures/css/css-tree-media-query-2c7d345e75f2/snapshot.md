## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] whitespace[8,10] ident[10,13] whitespace[13,15] colon[15,16] whitespace[16,18] number[18,19]integer whitespace[19,21] delim[21,22] whitespace[22,24] number[24,25]integer whitespace[25,27] right-parenthesis[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[28,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: Whitespace[8,10] value="  "
      value[1]: Ident[10,13] value="foo"
      value[2]: Whitespace[13,15] value="  "
      value[3]: Colon[15,16] value=":"
      value[4]: Whitespace[16,18] value="  "
      value[5]: Number[18,19] value=3 integer value[18,19]
      value[6]: Whitespace[19,21] value="  "
      value[7]: Delim[21,22] value="/"
      value[8]: Whitespace[22,24] value="  "
      value[9]: Number[24,25] value=4 integer value[24,25]
      value[10]: Whitespace[25,27] value="  "
```

## prints {"mode":"beautify"}: code

```
@media (  foo  :  3  /  4  ) {}
```

## prints {"mode":"copy"}: code

```
@media (  foo  :  3  /  4  ){}
```

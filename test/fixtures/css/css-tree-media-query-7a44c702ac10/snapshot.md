## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer whitespace[9,10] delim[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] number[16,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="media" name[1,6] block[18,20]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Delim[10,11] value="<"
      value[3]: Whitespace[11,12] value=" "
      value[4]: Number[12,13] value=2 integer value[12,13]
      value[5]: Whitespace[13,14] value=" "
      value[6]: Delim[14,15] value="<"
      value[7]: Whitespace[15,16] value=" "
      value[8]: Number[16,17] value=3 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
@media (1 < 2 < 3) {
}

```

## prints {"mode":"copy"}: code

```
@media (1 < 2 < 3){}
```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer whitespace[9,10] delim[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] number[16,17]integer whitespace[17,18] comment[18,22|20,20|18,20]/* whitespace[22,23] delim[23,24] whitespace[24,25] comment[25,29|27,27|25,27]/* whitespace[29,30] number[30,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] number[34,35]integer comment[35,39|37,37|35,37]/* delim[39,40] comment[40,44|42,42|40,42]/* number[44,45]integer right-parenthesis[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[46,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,46] value="("
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Delim[10,11] value="/"
      value[3]: Whitespace[11,12] value=" "
      value[4]: Number[12,13] value=2 integer value[12,13]
      value[5]: Whitespace[13,14] value=" "
      value[6]: Delim[14,15] value="<"
      value[7]: Whitespace[15,16] value=" "
      value[8]: Number[16,17] value=1 integer value[16,17]
      value[9]: Whitespace[17,18] value=" "
      value[10]: Whitespace[22,23] value=" "
      value[11]: Delim[23,24] value="/"
      value[12]: Whitespace[24,25] value=" "
      value[13]: Whitespace[29,30] value=" "
      value[14]: Number[30,31] value=3 integer value[30,31]
      value[15]: Whitespace[31,32] value=" "
      value[16]: Delim[32,33] value="<"
      value[17]: Whitespace[33,34] value=" "
      value[18]: Number[34,35] value=1 integer value[34,35]
      value[19]: Delim[39,40] value="/"
      value[20]: Number[44,45] value=4 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
@media (1 / 2 < 1 /**/ / /**/ 3 < 1/**///**/4) {
}

```

## prints {"mode":"copy"}: code

```
@media (1 / 2 < 1 /**/ / /**/ 3 < 1/**///**/4){}
```

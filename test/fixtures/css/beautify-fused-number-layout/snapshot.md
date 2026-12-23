## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer number[5,7]integer number[7,9]integer number[9,11]integer number[11,13]integer number[13,15]integer number[15,17]integer number[17,19]integer number[19,21]integer number[21,23]integer number[23,25]integer number[25,27]integer number[27,29]integer number[29,31]integer number[31,33]integer number[33,35]integer number[35,37]integer number[37,39]integer number[39,41]integer number[41,43]integer number[43,45]integer number[45,47]integer number[47,49]integer number[49,51]integer number[51,53]integer number[53,55]integer number[55,57]integer number[57,59]integer number[59,61]integer number[61,63]integer number[63,65]integer right-curly-bracket[65,66] whitespace[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,70] colon[70,71] number[71,72]integer number[72,74]integer comment[74,78|76,76|74,76]/* number[78,80]integer whitespace[80,81] string[81,92|82,91] whitespace[92,93] function[93,97|93,96] string[97,102|98,101] right-parenthesis[102,103] whitespace[103,104] function[104,106|104,105] number[106,107]integer number[107,109]integer number[109,111]integer right-parenthesis[111,112] right-curly-bracket[112,113] whitespace[113,114] end=114
```

## parses: tree

```
Stylesheet[0,114]
  rules[0]: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,65] name="x" name[2,3] value[4,65]
      value[0]: Number[4,5] value=1 integer value[4,5]
      value[1]: Number[5,7] value=-1 integer value[5,7]
      value[2]: Number[7,9] value=-1 integer value[7,9]
      value[3]: Number[9,11] value=-1 integer value[9,11]
      value[4]: Number[11,13] value=-1 integer value[11,13]
      value[5]: Number[13,15] value=-1 integer value[13,15]
      value[6]: Number[15,17] value=-1 integer value[15,17]
      value[7]: Number[17,19] value=-1 integer value[17,19]
      value[8]: Number[19,21] value=-1 integer value[19,21]
      value[9]: Number[21,23] value=-1 integer value[21,23]
      value[10]: Number[23,25] value=-1 integer value[23,25]
      value[11]: Number[25,27] value=-1 integer value[25,27]
      value[12]: Number[27,29] value=-1 integer value[27,29]
      value[13]: Number[29,31] value=-1 integer value[29,31]
      value[14]: Number[31,33] value=-1 integer value[31,33]
      value[15]: Number[33,35] value=-1 integer value[33,35]
      value[16]: Number[35,37] value=-1 integer value[35,37]
      value[17]: Number[37,39] value=-1 integer value[37,39]
      value[18]: Number[39,41] value=-1 integer value[39,41]
      value[19]: Number[41,43] value=-1 integer value[41,43]
      value[20]: Number[43,45] value=-1 integer value[43,45]
      value[21]: Number[45,47] value=-1 integer value[45,47]
      value[22]: Number[47,49] value=-1 integer value[47,49]
      value[23]: Number[49,51] value=-1 integer value[49,51]
      value[24]: Number[51,53] value=-1 integer value[51,53]
      value[25]: Number[53,55] value=-1 integer value[53,55]
      value[26]: Number[55,57] value=-1 integer value[55,57]
      value[27]: Number[57,59] value=-1 integer value[57,59]
      value[28]: Number[59,61] value=-1 integer value[59,61]
      value[29]: Number[61,63] value=-1 integer value[61,63]
      value[30]: Number[63,65] value=-1 integer value[63,65]
  rules[1]: QualifiedRule[67,113] block[68,113]
    prelude: Ident[67,68] value="b"
    declarations: Declaration[69,112] name="x" name[69,70] value[71,112]
      value[0]: Number[71,72] value=1 integer value[71,72]
      value[1]: Number[72,74] value=-1 integer value[72,74]
      value[2]: Number[78,80] value=-1 integer value[78,80]
      value[3]: Whitespace[80,81] value=" "
      value[4]: String[81,92] value="two words" value[82,91]
      value[5]: Whitespace[92,93] value=" "
      value[6]: Function[93,103] name="url" name[93,96]
        value: String[97,102] value="a b" value[98,101]
      value[7]: Whitespace[103,104] value=" "
      value[8]: Function[104,112] name="f" name[104,105]
        value[0]: Number[106,107] value=1 integer value[106,107]
        value[1]: Number[107,109] value=-1 integer value[107,109]
        value[2]: Number[109,111] value=-1 integer value[109,111]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1
    -1 -1 -1 -1 -1 -1;
}
b {
  x: 1 -1/**/-1 "two words" url("a b") f(1 -1 -1);
}

```

## prints {"mode":"minify"}: code

```
a{x:1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1}b{x:1-1-1"two words"url(a\ b)f(1-1-1)}
```

## prints {"mode":"beautify","printWidth":10}: code

```
a {
  x: 1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1 -1
    -1;
}
b {
  x: 1
    -1/**/-1
    "two words"
    url(
      "a b"
    )
    f(
      1 -1
        -1
    );
}

```

## prints {"mode":"beautify","printWidth":40}: code

```
a {
  x: 1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1
    -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1
    -1 -1 -1 -1 -1 -1 -1;
}
b {
  x: 1 -1/**/-1 "two words" url("a b")
    f(1 -1 -1);
}

```

## prints {"mode":"copy"}: code

```
a{x:1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1-1}
b{x:1-1/**/-1 "two words" url("a b") f(1-1-1)}

```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer whitespace[10,11] delim[11,12] whitespace[12,13] number[13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] number[25,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="p" name[2,3] value[4,27]
      value: Function[4,27] name="calc" name[4,8]
        value[0]: Number[9,10] value=1 integer value[9,10]
        value[1]: Whitespace[10,11] value=" "
        value[2]: Delim[11,12] value="+"
        value[3]: Whitespace[12,13] value=" "
        value[4]: Number[13,14] value=2 integer value[13,14]
        value[5]: Whitespace[14,15] value=" "
        value[6]: Delim[15,16] value="*"
        value[7]: Whitespace[16,17] value=" "
        value[8]: Number[17,18] value=3 integer value[17,18]
        value[9]: Whitespace[18,19] value=" "
        value[10]: Delim[19,20] value="/"
        value[11]: Whitespace[20,21] value=" "
        value[12]: Number[21,22] value=4 integer value[21,22]
        value[13]: Whitespace[22,23] value=" "
        value[14]: Delim[23,24] value="-"
        value[15]: Whitespace[24,25] value=" "
        value[16]: Number[25,26] value=5 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1 + 2 * 3 / 4 - 5);
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(-2.5)}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1 + 2 * 3 / 4 - 5)}
```

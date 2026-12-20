## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] percentage[9,11|9,10]integer whitespace[11,12] delim[12,13] whitespace[13,14] left-parenthesis[14,15] number[15,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] left-parenthesis[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] number[26,27]integer right-parenthesis[27,28] right-parenthesis[28,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="p" name[2,3] value[4,30]
      value: Function[4,30] name="calc" name[4,8]
        value[0]: Percentage[9,11] value=1 integer value[9,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Delim[12,13] value="+"
        value[3]: Whitespace[13,14] value=" "
        value[4]: SimpleBlock[14,29] value="("
          value[0]: Number[15,16] value=2 integer value[15,16]
          value[1]: Whitespace[16,17] value=" "
          value[2]: Delim[17,18] value="*"
          value[3]: Whitespace[18,19] value=" "
          value[4]: SimpleBlock[19,28] value="("
            value[0]: Dimension[20,23] name="em" value=3 integer name[21,23] value[20,21]
            value[1]: Whitespace[23,24] value=" "
            value[2]: Delim[24,25] value="/"
            value[3]: Whitespace[25,26] value=" "
            value[4]: Number[26,27] value=4 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1% + (2 * (3em / 4)));
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1% + 1.5em)}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1% + (2 * (3em / 4)))}
```

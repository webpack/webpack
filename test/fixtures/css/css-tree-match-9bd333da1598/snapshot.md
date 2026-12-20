## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] left-parenthesis[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] delim[20,21] whitespace[21,22] number[22,23]integer right-parenthesis[23,24] whitespace[24,25] delim[25,26] whitespace[26,27] percentage[27,30|27,29]integer right-parenthesis[30,31] whitespace[31,32] ident[32,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="p" name[2,3] value[4,38]
      value[0]: Function[4,31] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="+"
        value[3]: Whitespace[14,15] value=" "
        value[4]: SimpleBlock[15,24] value="("
          value[0]: Dimension[16,19] name="px" value=2 integer name[17,19] value[16,17]
          value[1]: Whitespace[19,20] value=" "
          value[2]: Delim[20,21] value="/"
          value[3]: Whitespace[21,22] value=" "
          value[4]: Number[22,23] value=3 integer value[22,23]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Delim[25,26] value="+"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Percentage[27,30] value=10 integer value[27,29]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Ident[32,38] value="normal"
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1px + (2px / 3) + 10%) normal;
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1px + (2px/3) + 10%)normal}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1px + (2px / 3) + 10%) normal}
```

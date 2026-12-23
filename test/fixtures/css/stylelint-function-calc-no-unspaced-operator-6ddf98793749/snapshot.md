## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,13|9,12] ident[13,17] whitespace[17,18] ident[18,21] whitespace[21,22] function[22,27|22,26] ident[27,28] number[28,30]integer right-parenthesis[30,31] whitespace[31,32] function[32,37|32,36] ident[37,39] number[39,41]integer right-parenthesis[41,42] whitespace[42,43] function[43,48|43,47] function[48,54|48,53] dimension[54,58|54,56|56,58]integer dimension[58,62|58,60|60,62]integer comma[62,63] whitespace[63,64] ident[64,65] number[65,67]integer comma[67,68] whitespace[68,69] ident[69,73] right-parenthesis[73,74] right-parenthesis[74,75] right-parenthesis[75,76] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[2,79]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,76] name="top" name[4,7] value[9,76]
      value: Function[9,76] name="rgb" name[9,12]
        value[0]: Ident[13,17] value="from"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Ident[18,21] value="red"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Function[22,31] name="calc" name[22,26]
          value[0]: Ident[27,28] value="r"
          value[1]: Number[28,30] value=1 integer value[28,30]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Function[32,42] name="calc" name[32,36]
          value[0]: Ident[37,39] value="g-"
          value[1]: Number[39,41] value=2 integer value[39,41]
        value[7]: Whitespace[42,43] value=" "
        value[8]: Function[43,75] name="calc" name[43,47]
          value: Function[48,74] name="clamp" name[48,53]
            value[0]: Dimension[54,58] name="px" value=10 integer name[56,58] value[54,56]
            value[1]: Dimension[58,62] name="px" value=2 integer name[60,62] value[58,60]
            value[2]: Comma[62,63] value=","
            value[3]: Whitespace[63,64] value=" "
            value[4]: Ident[64,65] value="g"
            value[5]: Number[65,67] value=2 integer value[65,67]
            value[6]: Comma[67,68] value=","
            value[7]: Whitespace[68,69] value=" "
            value[8]: Ident[69,73] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  top: rgb(from red calc(r+1) calc(g-+2) calc(clamp(10px +2px, g+2, none)));
}

```

## prints {"mode":"minify"}: code

```
a{top:rgb(from red calc(r 1) calc(g- 2) calc(clamp(10px 2px,g 2,none)))}
```

## prints {"mode":"copy"}: code

```
a { top: rgb(from red calc(r+1) calc(g-+2) calc(clamp(10px+2px, g+2, none))); }
```

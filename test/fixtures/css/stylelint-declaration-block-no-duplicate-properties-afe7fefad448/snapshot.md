## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,20|16,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,27|23,24|24,27]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] function[37,42|37,41] dimension[42,46|42,44|44,46]integer whitespace[46,47] delim[47,48] whitespace[48,49] dimension[49,53|49,50|50,53]integer right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="width" name[4,9] value[11,28]
      value: Function[11,28] name="CaLC" name[11,15]
        value[0]: Dimension[16,20] name="px" value=10 integer name[18,20] value[16,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,27] name="rem" value=4 integer name[24,27] value[23,24]
    declarations[1]: Declaration[30,54] name="width" name[30,35] value[37,54]
      value: Function[37,54] name="calc" name[37,41]
        value[0]: Dimension[42,46] name="px" value=10 integer name[44,46] value[42,44]
        value[1]: Whitespace[46,47] value=" "
        value[2]: Delim[47,48] value="+"
        value[3]: Whitespace[48,49] value=" "
        value[4]: Dimension[49,53] name="rem" value=2 integer name[50,53] value[49,50]
```

## prints {"mode":"beautify"}: code

```
p {
  width: calc(10px + 4rem);
  width: calc(10px + 2rem);
}

```

## prints {"mode":"minify"}: code

```
p{width:calc(10px + 4rem);width:calc(10px + 2rem)}
```

## prints {"mode":"copy"}: code

```
p { width: CaLC(10px + 4rem); width: calc(10px + 2rem); }
```

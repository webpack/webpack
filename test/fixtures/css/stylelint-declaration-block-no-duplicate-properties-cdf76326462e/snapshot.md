## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,21|16,19|19,21]integer whitespace[21,22] comment[22,37|24,35|22,24]/* whitespace[37,39] delim[39,40] whitespace[40,41] dimension[41,45|41,43|43,45]integer right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] ident[48,53] colon[53,54] whitespace[54,55] function[55,60|55,59] dimension[60,65|60,63|63,65]integer whitespace[65,66] delim[66,67] whitespace[67,68] dimension[68,72|68,70|70,72]integer right-parenthesis[72,73] semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,46] name="width" name[4,9] value[11,46]
      value: Function[11,46] name="calc" name[11,15]
        value[0]: Dimension[16,21] name="vw" value=100 integer name[19,21] value[16,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Whitespace[37,39] value="  "
        value[3]: Delim[39,40] value="+"
        value[4]: Whitespace[40,41] value=" "
        value[5]: Dimension[41,45] name="vw" value=10 integer name[43,45] value[41,43]
    declarations[1]: Declaration[48,73] name="width" name[48,53] value[55,73]
      value: Function[55,73] name="calc" name[55,59]
        value[0]: Dimension[60,65] name="vw" value=100 integer name[63,65] value[60,63]
        value[1]: Whitespace[65,66] value=" "
        value[2]: Delim[66,67] value="+"
        value[3]: Whitespace[67,68] value=" "
        value[4]: Dimension[68,72] name="vw" value=10 integer name[70,72] value[68,70]
```

## prints {"mode":"beautify"}: code

```
p {
  width: calc(100vw /* a comment */ + 10vw);
  width: calc(100vw + 10vw);
}

```

## prints {"mode":"minify"}: code

```
p{width:110vw}
```

## prints {"mode":"copy"}: code

```
p { width: calc(100vw /* a comment */  + 10vw); width: calc(100vw + 10vw); }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] delim[18,19] colon[19,20] ident[20,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,31] colon[31,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] comment[42,52|44,50|42,44]/* whitespace[52,53] ident[53,54] whitespace[54,55] left-curly-bracket[55,56] whitespace[56,57] ident[57,61] colon[61,62] whitespace[62,63] number[63,64]integer semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] whitespace[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    rules: QualifiedRule[18,39] block[26,39]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Colon[19,20] value=":"
      prelude[2]: Ident[20,25] value="hover"
      prelude[3]: Whitespace[25,26] value=" "
      declarations: Declaration[28,36] name="top" name[28,31] value[33,36]
        value: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
  rules[1]: QualifiedRule[53,67] block[55,67]
    prelude[0]: Ident[53,54] value="b"
    prelude[1]: Whitespace[54,55] value=" "
    declarations: Declaration[57,64] name="left" name[57,61] value[63,64]
      value: Number[63,64] value=0 integer value[63,64]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  &:hover {
    top: 1px;
  }
}
/* note */
b {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&:hover{top:1px}}b{left:0}
```

## prints {"mode":"copy"}: code

```
a {
	color: red;
	&:hover { top: 1px; }
}
/* note */
b { left: 0; }

```

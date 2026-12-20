## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,12] colon[12,13] whitespace[13,14] number[14,16]integer semicolon[16,17] whitespace[17,18] ident[18,28] colon[28,29] whitespace[29,30] dimension[30,32|30,31|31,32]integer whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] delim[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,47] colon[47,48] whitespace[48,49] number[49,53]integer semicolon[53,54] whitespace[54,55] ident[55,65] colon[65,66] whitespace[66,67] ident[67,74] whitespace[74,75] dimension[75,77|75,76|76,77]integer whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules[0]: QualifiedRule[0,34] block[3,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,16] name="z-index" name[5,12] value[14,16]
      value: Number[14,16] value=10 integer value[14,16]
    declarations[1]: Declaration[18,33] name="transition" name[18,28] value[30,32]
      value: Dimension[30,32] name="s" value=1 integer name[31,32] value[30,31]
  rules[1]: QualifiedRule[35,79] block[38,79]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="b"
    prelude[2]: Whitespace[37,38] value=" "
    declarations[0]: Declaration[40,53] name="z-index" name[40,47] value[49,53]
      value: Number[49,53] value=2000 integer value[49,53]
    declarations[1]: Declaration[55,78] name="transition" name[55,65] value[67,77]
      value[0]: Ident[67,74] value="opacity"
      value[1]: Whitespace[74,75] value=" "
      value[2]: Dimension[75,77] name="s" value=1 integer name[76,77] value[75,76]
```

## prints {"mode":"beautify"}: code

```
.a {
  z-index: 10;
  transition: 1s;
}
.b {
  z-index: 2000;
  transition: opacity 1s;
}

```

## prints {"mode":"minify"}: code

```
.a{z-index:10;transition:1s}.b{z-index:2000;transition:opacity 1s}
```

## prints {"mode":"minify","transforms":{"rebaseZIndex":true}}: code

```
.a{z-index:10;transition:1s}.b{z-index:2000;transition:opacity 1s}
```

## prints {"mode":"copy"}: code

```
.a { z-index: 10; transition: 1s }
.b { z-index: 2000; transition: opacity 1s }

```

## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] comment[14,20|16,18|14,16]/* whitespace[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] delim[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,39] colon[39,40] whitespace[40,41] string[41,44|42,43] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,27] block[3,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,24] name="--x" name[5,8] value[10,24]
      value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Whitespace[20,21] value=" "
      value[3]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
  rules[1]: QualifiedRule[27,47] block[30,47]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="b"
    prelude[2]: Whitespace[29,30] value=" "
    declarations: Declaration[32,44] name="content" name[32,39] value[41,44]
      value: String[41,44] value="y" value[42,43]
```

## prints {"mode":"beautify"}: code

```
.a {
  --x: 1px /*!k*/ 2px;
}
.b {
  content: "y";
}

```

## prints {"mode":"minify"}: code

```
.a{--x:1px /*!k*/ 2px}.b{content:"y"}
```

## prints {"mode":"copy"}: code

```
.a {
--x: 1px /*!k*/ 2px;
}.b {
content: 'y';
}
```

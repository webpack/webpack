## tokenizes: tokens

```
cdo[0,4] cdc[4,7] whitespace[7,9] cdo[9,13] whitespace[13,14] cdc[14,17] whitespace[17,19] cdo[19,23] whitespace[23,24] delim[24,25] ident[25,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] ident[31,36] colon[36,37] whitespace[37,38] ident[38,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,45] cdc[45,48] whitespace[48,50] ident[50,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,57] ident[57,62] colon[62,63] whitespace[63,64] ident[64,67] semicolon[67,68] whitespace[68,69] right-curly-bracket[69,70] whitespace[70,72] cdo[72,76] whitespace[76,78] delim[78,79] ident[79,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,88] ident[88,93] colon[93,94] whitespace[94,95] ident[95,98] semicolon[98,99] whitespace[99,100] right-curly-bracket[100,101] whitespace[101,103] cdc[103,106] whitespace[106,108] delim[108,109] ident[109,113] whitespace[113,114] left-curly-bracket[114,115] right-curly-bracket[115,116] whitespace[116,117] end=117
```

## parses: tree

```
Stylesheet[0,117]
  rules[0]: QualifiedRule[24,43] block[29,43]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,28] value="foo"
    prelude[2]: Whitespace[28,29] value=" "
    declarations: Declaration[31,42] name="color" name[31,36] value[38,41]
      value: Ident[38,41] value="red"
  rules[1]: QualifiedRule[50,70] block[54,70]
    prelude[0]: Ident[50,53] value="div"
    prelude[1]: Whitespace[53,54] value=" "
    declarations: Declaration[57,67] name="color" name[57,62] value[64,67]
      value: Ident[64,67] value="red"
  rules[2]: QualifiedRule[78,101] block[85,101]
    prelude[0]: Delim[78,79] value="."
    prelude[1]: Ident[79,84] value="class"
    prelude[2]: Whitespace[84,85] value=" "
    declarations: Declaration[88,98] name="color" name[88,93] value[95,98]
      value: Ident[95,98] value="red"
  rules[3]: QualifiedRule[108,116] block[114,116]
    prelude[0]: Delim[108,109] value="."
    prelude[1]: Ident[109,113] value="test"
    prelude[2]: Whitespace[113,114] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: red;
}
div {
  color: red;
}
.class {
  color: red;
}
.test {
}

```

## prints {"mode":"minify"}: code

```
.class,.foo,div{color:red}
```

## prints {"mode":"copy"}: code

```
<!---->

<!-- -->

<!-- .foo { color: red }  -->

div {
	color: red;
}

<!--

.class {
	color: red;
}

-->

.test {}

```

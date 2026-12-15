## tokenizes: tokens

```
whitespace[0,2] delim[2,3] ident[3,4] whitespace[4,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,12] whitespace[12,13] colon[13,14] whitespace[14,15] hash[15,22|16,22]# whitespace[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,28] ident[28,32] whitespace[32,33] delim[33,34] whitespace[34,35] ident[35,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,49] colon[49,50] whitespace[50,51] ident[51,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,58] ident[58,59] left-square-bracket[59,60] ident[60,64] delim[64,65] string[65,70|66,69] right-square-bracket[70,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,74] ident[74,78] colon[78,79] whitespace[79,80] ident[80,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules[0]: QualifiedRule[2,26] block[6,26]
    prelude[0]: Delim[2,3] value="."
    prelude[1]: Ident[3,4] value="a"
    prelude[2]: Whitespace[4,6] value="  "
    declarations: Declaration[8,23] name="fill" name[8,12] value[15,22]
      value: Hash[15,22] value="FFFFFF" id name[16,22]
  rules[1]: QualifiedRule[28,56] block[41,56]
    prelude[0]: Ident[28,32] value="text"
    prelude[1]: Whitespace[32,33] value=" "
    prelude[2]: Delim[33,34] value=">"
    prelude[3]: Whitespace[34,35] value=" "
    prelude[4]: Ident[35,40] value="tspan"
    prelude[5]: Whitespace[40,41] value=" "
    declarations: Declaration[43,55] name="stroke" name[43,49] value[51,54]
      value: Ident[51,54] value="red"
  rules[2]: QualifiedRule[58,86] block[72,86]
    prelude[0]: Ident[58,59] value="a"
    prelude[1]: SimpleBlock[59,71] value="["
      value[0]: Ident[60,64] value="href"
      value[1]: Delim[64,65] value="="
      value[2]: String[65,70] value="x&y" value[66,69]
    prelude[2]: Whitespace[71,72] value=" "
    declarations: Declaration[74,85] name="fill" name[74,78] value[80,84]
      value: Ident[80,84] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  fill: #ffffff;
}
text > tspan {
  stroke: red;
}
a[href="x&y"] {
  fill: blue;
}

```

## prints {"mode":"minify"}: code

```
.a{fill:#fff}text>tspan{stroke:red}a[href="x&y"]{fill:blue}
```

## prints {"mode":"copy"}: code

```

	.a  { fill : #FFFFFF ; }
	text > tspan { stroke: red }
	a[href="x&y"] { fill: blue }

```

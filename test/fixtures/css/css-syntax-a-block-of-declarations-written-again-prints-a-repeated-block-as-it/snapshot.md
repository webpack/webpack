## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] ident[14,18] semicolon[18,19] ident[19,24] colon[24,25] hash[25,32|26,32]# right-curly-bracket[32,33] whitespace[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,43] colon[43,44] dimension[44,47|44,45|45,47]integer whitespace[47,48] ident[48,52] semicolon[52,53] ident[53,58] colon[58,59] hash[59,66|60,66]# right-curly-bracket[66,67] whitespace[67,68] at-keyword[68,74|69,74] whitespace[74,75] ident[75,80] left-curly-bracket[80,81] delim[81,82] ident[82,83] left-curly-bracket[83,84] ident[84,90] colon[90,91] dimension[91,94|91,92|92,94]integer whitespace[94,95] ident[95,99] semicolon[99,100] ident[100,105] colon[105,106] hash[106,113|107,113]# right-curly-bracket[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules[0]: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,18] name="margin" name[3,9] value[10,18]
      value[0]: Dimension[10,13] name="px" value=0 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,18] value="auto"
    declarations[1]: Declaration[19,32] name="color" name[19,24] value[25,32]
      value: Hash[25,32] value="ff0000" id name[26,32]
  rules[1]: QualifiedRule[34,67] block[36,67]
    prelude[0]: Delim[34,35] value="."
    prelude[1]: Ident[35,36] value="b"
    declarations[0]: Declaration[37,52] name="margin" name[37,43] value[44,52]
      value[0]: Dimension[44,47] name="px" value=0 integer name[45,47] value[44,45]
      value[1]: Whitespace[47,48] value=" "
      value[2]: Ident[48,52] value="auto"
    declarations[1]: Declaration[53,66] name="color" name[53,58] value[59,66]
      value: Hash[59,66] value="ff0000" id name[60,66]
  rules[2]: AtRule[68,115] name="media" name[69,74] block[80,115]
    prelude[0]: Whitespace[74,75] value=" "
    prelude[1]: Ident[75,80] value="print"
    rules: QualifiedRule[81,114] block[83,114]
      prelude[0]: Delim[81,82] value="."
      prelude[1]: Ident[82,83] value="c"
      declarations[0]: Declaration[84,99] name="margin" name[84,90] value[91,99]
        value[0]: Dimension[91,94] name="px" value=0 integer name[92,94] value[91,92]
        value[1]: Whitespace[94,95] value=" "
        value[2]: Ident[95,99] value="auto"
      declarations[1]: Declaration[100,113] name="color" name[100,105] value[106,113]
        value: Hash[106,113] value="ff0000" id name[107,113]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 0px auto;
  color: #ff0000;
}
.b {
  margin: 0px auto;
  color: #ff0000;
}
@media print {
  .c {
    margin: 0px auto;
    color: #ff0000;
  }
}

```

## prints {"mode":"minify"}: code

```
.a,.b{color:red;margin:0 auto}@media print{.c{color:red;margin:0 auto}}
```

## prints {"mode":"copy"}: code

```
.a{margin:0px auto;color:#ff0000}
.b{margin:0px auto;color:#ff0000}
@media print{.c{margin:0px auto;color:#ff0000}}
```

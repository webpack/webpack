## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] colon[5,6] colon[6,7] ident[7,23] comma[23,24] delim[24,25] ident[25,26] colon[26,27] colon[27,28] ident[28,44] left-curly-bracket[44,45] ident[45,52] colon[52,53] number[53,54]integer right-curly-bracket[54,55] delim[55,56] ident[56,57] colon[57,58] colon[58,59] ident[59,70] left-curly-bracket[70,71] ident[71,76] colon[76,77] ident[77,80] right-curly-bracket[80,81] delim[81,82] ident[82,83] colon[83,84] colon[84,85] ident[85,96] left-curly-bracket[96,97] ident[97,102] colon[102,103] ident[103,107] right-curly-bracket[107,108] right-curly-bracket[108,109] end=109
```

## parses: tree

```
Stylesheet[0,109]
  rules: QualifiedRule[0,109] block[2,109]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,55] block[44,55]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      prelude[2]: Colon[5,6] value=":"
      prelude[3]: Colon[6,7] value=":"
      prelude[4]: Ident[7,23] value="-moz-placeholder"
      prelude[5]: Comma[23,24] value=","
      prelude[6]: Delim[24,25] value="."
      prelude[7]: Ident[25,26] value="b"
      prelude[8]: Colon[26,27] value=":"
      prelude[9]: Colon[27,28] value=":"
      prelude[10]: Ident[28,44] value="-moz-placeholder"
      declarations: Declaration[45,54] name="opacity" name[45,52] value[53,54]
        value: Number[53,54] value=1 integer value[53,54]
    rules[1]: QualifiedRule[55,81] block[70,81]
      prelude[0]: Delim[55,56] value="."
      prelude[1]: Ident[56,57] value="a"
      prelude[2]: Colon[57,58] value=":"
      prelude[3]: Colon[58,59] value=":"
      prelude[4]: Ident[59,70] value="placeholder"
      declarations: Declaration[71,80] name="color" name[71,76] value[77,80]
        value: Ident[77,80] value="red"
    rules[2]: QualifiedRule[81,108] block[96,108]
      prelude[0]: Delim[81,82] value="."
      prelude[1]: Ident[82,83] value="b"
      prelude[2]: Colon[83,84] value=":"
      prelude[3]: Colon[84,85] value=":"
      prelude[4]: Ident[85,96] value="placeholder"
      declarations: Declaration[97,107] name="color" name[97,102] value[103,107]
        value: Ident[103,107] value="blue"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a::-moz-placeholder,
  .b::-moz-placeholder {
    opacity: 1;
  }
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
.p{.a::placeholder{color:red}.b::placeholder{color:blue}}
```

## prints {"mode":"copy"}: code

```
.p{.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:blue}}
```

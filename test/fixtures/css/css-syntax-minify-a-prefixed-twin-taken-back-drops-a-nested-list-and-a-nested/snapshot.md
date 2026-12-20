## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] colon[5,6] colon[6,7] ident[7,23] comma[23,24] delim[24,25] ident[25,26] colon[26,27] colon[27,28] ident[28,44] left-curly-bracket[44,45] ident[45,52] colon[52,53] number[53,54]integer right-curly-bracket[54,55] colon[55,56] colon[56,57] ident[57,73] left-curly-bracket[73,74] ident[74,75] colon[75,76] number[76,77]integer right-curly-bracket[77,78] delim[78,79] ident[79,80] colon[80,81] colon[81,82] ident[82,93] left-curly-bracket[93,94] ident[94,99] colon[99,100] ident[100,103] right-curly-bracket[103,104] delim[104,105] ident[105,106] colon[106,107] colon[107,108] ident[108,119] left-curly-bracket[119,120] ident[120,125] colon[125,126] ident[126,130] right-curly-bracket[130,131] colon[131,132] colon[132,133] ident[133,144] left-curly-bracket[144,145] ident[145,146] colon[146,147] number[147,148]integer right-curly-bracket[148,149] right-curly-bracket[149,150] end=150
```

## parses: tree

```
Stylesheet[0,150]
  rules: QualifiedRule[0,150] block[2,150]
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
    rules[1]: QualifiedRule[55,78] block[73,78]
      prelude[0]: Colon[55,56] value=":"
      prelude[1]: Colon[56,57] value=":"
      prelude[2]: Ident[57,73] value="-moz-placeholder"
      declarations: Declaration[74,77] name="x" name[74,75] value[76,77]
        value: Number[76,77] value=1 integer value[76,77]
    rules[2]: QualifiedRule[78,104] block[93,104]
      prelude[0]: Delim[78,79] value="."
      prelude[1]: Ident[79,80] value="a"
      prelude[2]: Colon[80,81] value=":"
      prelude[3]: Colon[81,82] value=":"
      prelude[4]: Ident[82,93] value="placeholder"
      declarations: Declaration[94,103] name="color" name[94,99] value[100,103]
        value: Ident[100,103] value="red"
    rules[3]: QualifiedRule[104,131] block[119,131]
      prelude[0]: Delim[104,105] value="."
      prelude[1]: Ident[105,106] value="b"
      prelude[2]: Colon[106,107] value=":"
      prelude[3]: Colon[107,108] value=":"
      prelude[4]: Ident[108,119] value="placeholder"
      declarations: Declaration[120,130] name="color" name[120,125] value[126,130]
        value: Ident[126,130] value="blue"
    rules[4]: QualifiedRule[131,149] block[144,149]
      prelude[0]: Colon[131,132] value=":"
      prelude[1]: Colon[132,133] value=":"
      prelude[2]: Ident[133,144] value="placeholder"
      declarations: Declaration[145,148] name="x" name[145,146] value[147,148]
        value: Number[147,148] value=1 integer value[147,148]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a::-moz-placeholder,
  .b::-moz-placeholder {
    opacity: 1;
  }
  ::-moz-placeholder {
    x: 1;
  }
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: blue;
  }
  ::placeholder {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}::-moz-placeholder{x:1}.a::placeholder{color:red}.b::placeholder{color:blue}::placeholder{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
.p{.a::placeholder{color:red}.b::placeholder{color:blue}::placeholder{x:1}}
```

## prints {"mode":"copy"}: code

```
.p{.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}::-moz-placeholder{x:1}.a::placeholder{color:red}.b::placeholder{color:blue}::placeholder{x:1}}
```

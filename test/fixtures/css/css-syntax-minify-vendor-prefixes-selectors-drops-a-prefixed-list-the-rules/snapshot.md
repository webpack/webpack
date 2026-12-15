## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,20] comma[20,21] delim[21,22] ident[22,23] colon[23,24] colon[24,25] ident[25,41] left-curly-bracket[41,42] ident[42,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] delim[52,53] ident[53,54] colon[54,55] colon[55,56] ident[56,67] left-curly-bracket[67,68] ident[68,73] colon[73,74] ident[74,77] right-curly-bracket[77,78] delim[78,79] ident[79,80] colon[80,81] colon[81,82] ident[82,93] left-curly-bracket[93,94] ident[94,99] colon[99,100] hash[100,104|101,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules[0]: QualifiedRule[0,52] block[41,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,20] value="-moz-placeholder"
    prelude[5]: Comma[20,21] value=","
    prelude[6]: Delim[21,22] value="."
    prelude[7]: Ident[22,23] value="b"
    prelude[8]: Colon[23,24] value=":"
    prelude[9]: Colon[24,25] value=":"
    prelude[10]: Ident[25,41] value="-moz-placeholder"
    declarations: Declaration[42,51] name="opacity" name[42,49] value[50,51]
      value: Number[50,51] value=1 integer value[50,51]
  rules[1]: QualifiedRule[52,78] block[67,78]
    prelude[0]: Delim[52,53] value="."
    prelude[1]: Ident[53,54] value="a"
    prelude[2]: Colon[54,55] value=":"
    prelude[3]: Colon[55,56] value=":"
    prelude[4]: Ident[56,67] value="placeholder"
    declarations: Declaration[68,77] name="color" name[68,73] value[74,77]
      value: Ident[74,77] value="red"
  rules[2]: QualifiedRule[78,105] block[93,105]
    prelude[0]: Delim[78,79] value="."
    prelude[1]: Ident[79,80] value="b"
    prelude[2]: Colon[80,81] value=":"
    prelude[3]: Colon[81,82] value=":"
    prelude[4]: Ident[82,93] value="placeholder"
    declarations: Declaration[94,104] name="color" name[94,99] value[100,104]
      value: Hash[100,104] value="00f" name[101,104]
```

## prints {"mode":"beautify"}: code

```
.a::-moz-placeholder,
.b::-moz-placeholder {
  opacity: 1;
}
.a::placeholder {
  color: red;
}
.b::placeholder {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:#00f}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
.a::placeholder{color:red}.b::placeholder{color:#00f}
```

## prints {"mode":"copy"}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:#00f}
```

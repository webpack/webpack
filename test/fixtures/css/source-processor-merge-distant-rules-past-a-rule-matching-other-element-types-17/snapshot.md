## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,37] colon[37,38] ident[38,42] right-curly-bracket[42,43] ident[43,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,53] colon[53,54] hash[54,58|55,58] right-curly-bracket[58,59] ident[59,61] left-curly-bracket[61,62] ident[62,67] colon[67,68] ident[68,71] semicolon[71,72] ident[72,82] colon[82,83] ident[83,87] right-curly-bracket[87,88] right-curly-bracket[88,89] end=89
```

## parses: tree

```
Stylesheet[0,89]
  rules: AtRule[0,89] name="media" name[1,6] block[13,89]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,43] block[16,43]
      prelude: Ident[14,16] value="h1"
      declarations[0]: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
      declarations[1]: Declaration[27,42] name="background" name[27,37] value[38,42]
        value: Ident[38,42] value="blue"
    rules[1]: QualifiedRule[43,59] block[47,59]
      prelude[0]: Ident[43,45] value="h2"
      prelude[1]: Delim[45,46] value="."
      prelude[2]: Ident[46,47] value="x"
      declarations: Declaration[48,58] name="color" name[48,53] value[54,58]
        value: Hash[54,58] value="00f" name[55,58]
    rules[2]: QualifiedRule[59,88] block[61,88]
      prelude: Ident[59,61] value="h2"
      declarations[0]: Declaration[62,71] name="color" name[62,67] value[68,71]
        value: Ident[68,71] value="red"
      declarations[1]: Declaration[72,87] name="background" name[72,82] value[83,87]
        value: Ident[83,87] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  h1 {
    color: red;
    background: blue;
  }
  h2.x {
    color: #00f;
  }
  h2 {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{h1{color:red;background:blue}h2.x{color:#00f}h2{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{h1{color:red;background:blue}h2.x{color:#00f}h2{color:red;background:blue}}
```

## prints {"mode":"copy"}: code

```
@media screen{h1{color:red;background:blue}h2.x{color:#00f}h2{color:red;background:blue}}
```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,37] colon[37,38] ident[38,42] right-curly-bracket[42,43] ident[43,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] hash[52,56|53,56] right-curly-bracket[56,57] ident[57,59] left-curly-bracket[59,60] ident[60,65] colon[65,66] ident[66,69] semicolon[69,70] ident[70,80] colon[80,81] ident[81,85] right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: AtRule[0,87] name="media" name[1,6] block[13,87]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,43] block[16,43]
      prelude: Ident[14,16] value="h1"
      declarations[0]: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
      declarations[1]: Declaration[27,42] name="background" name[27,37] value[38,42]
        value: Ident[38,42] value="blue"
    rules[1]: QualifiedRule[43,57] block[45,57]
      prelude: Ident[43,45] value="h3"
      declarations: Declaration[46,56] name="color" name[46,51] value[52,56]
        value: Hash[52,56] value="00f" name[53,56]
    rules[2]: QualifiedRule[57,86] block[59,86]
      prelude: Ident[57,59] value="h2"
      declarations[0]: Declaration[60,69] name="color" name[60,65] value[66,69]
        value: Ident[66,69] value="red"
      declarations[1]: Declaration[70,85] name="background" name[70,80] value[81,85]
        value: Ident[81,85] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  h1 {
    color: red;
    background: blue;
  }
  h3 {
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
@media screen{h1{color:red;background:blue}h3{color:#00f}h2{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{h1,h2{color:red;background:blue}h3{color:#00f}}
```

## prints {"mode":"copy"}: code

```
@media screen{h1{color:red;background:blue}h3{color:#00f}h2{color:red;background:blue}}
```

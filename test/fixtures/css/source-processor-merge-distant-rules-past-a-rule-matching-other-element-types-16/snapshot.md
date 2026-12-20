## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] ident[14,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,37] colon[37,38] ident[38,42] right-curly-bracket[42,43] at-keyword[43,49|44,49] whitespace[49,50] ident[50,55] left-curly-bracket[55,56] ident[56,58] left-curly-bracket[58,59] ident[59,64] colon[64,65] hash[65,69|66,69] right-curly-bracket[69,70] right-curly-bracket[70,71] ident[71,73] left-curly-bracket[73,74] ident[74,79] colon[79,80] ident[80,83] semicolon[83,84] ident[84,94] colon[94,95] ident[95,99] right-curly-bracket[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules: AtRule[0,101] name="media" name[1,6] block[13,101]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,43] block[16,43]
      prelude: Ident[14,16] value="h1"
      declarations[0]: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
      declarations[1]: Declaration[27,42] name="background" name[27,37] value[38,42]
        value: Ident[38,42] value="blue"
    rules[1]: AtRule[43,71] name="media" name[44,49] block[55,71]
      prelude[0]: Whitespace[49,50] value=" "
      prelude[1]: Ident[50,55] value="print"
      rules: QualifiedRule[56,70] block[58,70]
        prelude: Ident[56,58] value="h3"
        declarations: Declaration[59,69] name="color" name[59,64] value[65,69]
          value: Hash[65,69] value="00f" name[66,69]
    rules[2]: QualifiedRule[71,100] block[73,100]
      prelude: Ident[71,73] value="h2"
      declarations[0]: Declaration[74,83] name="color" name[74,79] value[80,83]
        value: Ident[80,83] value="red"
      declarations[1]: Declaration[84,99] name="background" name[84,94] value[95,99]
        value: Ident[95,99] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  h1 {
    color: red;
    background: blue;
  }
  @media print {
    h3 {
      color: #00f;
    }
  }
  h2 {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{h1{color:red;background:blue}@media print{h3{color:#00f}}h2{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{h1,h2{color:red;background:blue}@media print{h3{color:#00f}}}
```

## prints {"mode":"copy"}: code

```
@media screen{h1{color:red;background:blue}@media print{h3{color:#00f}}h2{color:red;background:blue}}
```

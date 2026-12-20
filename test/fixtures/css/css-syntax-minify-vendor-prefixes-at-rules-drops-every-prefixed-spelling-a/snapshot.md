## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] colon[13,14] colon[14,15] ident[15,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] colon[51,52] colon[52,53] ident[53,69] left-curly-bracket[69,70] ident[70,75] colon[75,76] ident[76,79] right-curly-bracket[79,80] colon[80,81] colon[81,82] ident[82,93] left-curly-bracket[93,94] ident[94,99] colon[99,100] ident[100,103] right-curly-bracket[103,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules: AtRule[0,105] name="media" name[1,6] block[12,105]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,51] block[40,51]
      prelude[0]: Colon[13,14] value=":"
      prelude[1]: Colon[14,15] value=":"
      prelude[2]: Ident[15,40] value="-webkit-input-placeholder"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
    rules[1]: QualifiedRule[51,80] block[69,80]
      prelude[0]: Colon[51,52] value=":"
      prelude[1]: Colon[52,53] value=":"
      prelude[2]: Ident[53,69] value="-moz-placeholder"
      declarations: Declaration[70,79] name="color" name[70,75] value[76,79]
        value: Ident[76,79] value="red"
    rules[2]: QualifiedRule[80,104] block[93,104]
      prelude[0]: Colon[80,81] value=":"
      prelude[1]: Colon[81,82] value=":"
      prelude[2]: Ident[82,93] value="placeholder"
      declarations: Declaration[94,103] name="color" name[94,99] value[100,103]
        value: Ident[100,103] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print {
  ::-webkit-input-placeholder {
    color: red;
  }
  ::-moz-placeholder {
    color: red;
  }
  ::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{::-webkit-input-placeholder{color:red}::-moz-placeholder{color:red}::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@media print{::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print{::-webkit-input-placeholder{color:red}::-moz-placeholder{color:red}::placeholder{color:red}}
```

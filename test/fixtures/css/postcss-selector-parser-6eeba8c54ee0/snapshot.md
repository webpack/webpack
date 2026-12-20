## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] ident[2,6] delim[6,7] whitespace[7,9] ident[9,13] whitespace[13,15] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: SimpleBlock[0,16] value="["
      value[0]: Delim[1,2] value="|"
      value[1]: Ident[2,6] value="href"
      value[2]: Delim[6,7] value="="
      value[3]: Whitespace[7,9] value="  "
      value[4]: Ident[9,13] value="test"
      value[5]: Whitespace[13,15] value="  "
    prelude[1]: Whitespace[16,17] value=" "
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
[|href="test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[|href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
[|href=  test  ] {color:red}
```

## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] ident[3,7] delim[7,8] whitespace[8,10] ident[10,14] whitespace[14,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: SimpleBlock[0,17] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Delim[2,3] value="|"
      value[2]: Ident[3,7] value="href"
      value[3]: Delim[7,8] value="="
      value[4]: Whitespace[8,10] value="  "
      value[5]: Ident[10,14] value="test"
      value[6]: Whitespace[14,16] value="  "
    prelude[1]: Whitespace[17,18] value=" "
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|href="test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*|href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
[*|href=  test  ] {color:red}
```

## tokenizes: tokens

```
delim[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] delim[10,11] whitespace[11,12] ident[12,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[8,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="search"
    prelude[2]: Whitespace[7,8] value=" "
    rules: QualifiedRule[10,32] block[17,32]
      prelude[0]: Delim[10,11] value="&"
      prelude[1]: Whitespace[11,12] value=" "
      prelude[2]: Ident[12,16] value="form"
      prelude[3]: Whitespace[16,17] value=" "
      declarations: Declaration[19,29] name="color" name[19,24] value[26,29]
        value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
.search {
  & form {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.search{& form{color:red}}
```

## prints {"mode":"copy"}: code

```
.search { & form { color: red; } }
```

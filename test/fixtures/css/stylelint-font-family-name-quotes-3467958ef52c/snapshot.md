## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,20] delim[20,21] ident[21,26] comma[26,27] whitespace[27,28] ident[28,33] comma[33,34] whitespace[34,35] ident[35,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="font-family" name[4,15] value[17,45]
      value[0]: Ident[17,20] value="Red"
      value[1]: Delim[20,21] value="/"
      value[2]: Ident[21,26] value="Black"
      value[3]: Comma[26,27] value=","
      value[4]: Whitespace[27,28] value=" "
      value[5]: Ident[28,33] value="Arial"
      value[6]: Comma[33,34] value=","
      value[7]: Whitespace[34,35] value=" "
      value[8]: Ident[35,45] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Red/Black, Arial, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Red/Black,Arial,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Red/Black, Arial, sans-serif; }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,20] comma[20,21] whitespace[21,22] ident[22,27] comma[27,28] whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="something" name[4,13] value[15,33]
      value[0]: Ident[15,20] value="black"
      value[1]: Comma[20,21] value=","
      value[2]: Whitespace[21,22] value=" "
      value[3]: Ident[22,27] value="white"
      value[4]: Comma[27,28] value=","
      value[5]: Whitespace[28,29] value=" "
      value[6]: Ident[29,33] value="gray"
```

## prints {"mode":"beautify"}: code

```
a {
  something: black, white, gray;
}

```

## prints {"mode":"minify"}: code

```
a{something:black,white,gray}
```

## prints {"mode":"copy"}: code

```
a { something: black, white, gray; }
```

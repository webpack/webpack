## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,40] right-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[41,52] name="color" name[41,46] value[47,52]
      value: Ident[47,52] value="green"
    rules[0]: QualifiedRule[13,27] block[15,27]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
      declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
        value: Ident[22,26] value="blue"
    rules[1]: QualifiedRule[27,41] block[29,41]
      prelude[0]: Delim[27,28] value="."
      prelude[1]: Ident[28,29] value="b"
      declarations: Declaration[30,40] name="color" name[30,35] value[36,40]
        value: Ident[36,40] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  .b {
    color: blue;
  }
  .b {
    color: blue;
  }
  color: green;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;.b{color:blue}color:green}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{color:red;.b{color:blue}color:green}
```

## prints {"mode":"copy"}: code

```
.a{color:red;.b{color:blue}.b{color:blue}color:green}
```

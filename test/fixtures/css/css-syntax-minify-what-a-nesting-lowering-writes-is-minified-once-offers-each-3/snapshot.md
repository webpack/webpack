## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,13] right-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    declarations: Declaration[3,13] name="color" name[3,8] value[9,13]
      value: Ident[9,13] value="blue"
  rules[1]: QualifiedRule[14,47] block[16,47]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="q"
    rules[0]: QualifiedRule[17,31] block[19,31]
      prelude[0]: Delim[17,18] value="."
      prelude[1]: Ident[18,19] value="r"
      declarations: Declaration[20,30] name="color" name[20,25] value[26,30]
        value: Ident[26,30] value="blue"
    rules[1]: QualifiedRule[31,46] block[33,46]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="s"
      declarations: Declaration[34,45] name="color" name[34,39] value[40,45]
        value: Ident[40,45] value="green"
```

## prints {"mode":"beautify"}: code

```
.p {
  color: blue;
}
.q {
  .r {
    color: blue;
  }
  .s {
    color: green;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{color:blue}.q{.r{color:blue}.s{color:green}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.p,.q .r{color:blue}.q .s{color:green}
```

## prints {"mode":"copy"}: code

```
.p{color:blue}.q{.r{color:blue}.s{color:green}}
```

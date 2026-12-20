## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] at-keyword[5,11|6,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[5,18] name="media" name[6,11] block[16,18]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Ident[12,15] value="all"
      prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[21,31] name="color" name[21,26] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
  }
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a {
 @media all {} 
 color: red;}
```

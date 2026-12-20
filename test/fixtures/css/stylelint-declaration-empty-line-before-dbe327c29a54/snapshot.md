## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] at-keyword[5,11|6,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[5,18] name="media" name[6,11] block[16,18]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Ident[12,15] value="all"
      prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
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

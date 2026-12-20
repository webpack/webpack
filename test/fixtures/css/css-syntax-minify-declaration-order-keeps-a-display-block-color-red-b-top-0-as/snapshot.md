## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,26] delim[26,27] whitespace[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
    rules: QualifiedRule[26,36] block[29,36]
      prelude[0]: Delim[26,27] value="&"
      prelude[1]: Whitespace[27,28] value=" "
      prelude[2]: Ident[28,29] value="b"
      declarations: Declaration[30,35] name="top" name[30,33] value[34,35]
        value: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  color: red;
  & b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{display:block;color:red;& b{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{display:block;color:red;& b{top:0}}
```

## prints {"mode":"copy"}: code

```
a{display:block;color:red;& b{top:0}}
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,15] name="color" name[5,10]
      prelude[0]: Colon[10,11] value=":"
      prelude[1]: Whitespace[11,12] value=" "
      prelude[2]: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @color : red;
}

```

## prints {"mode":"minify"}: code

```
a{@color: red}
```

## prints {"mode":"copy"}: code

```
a { @color: red; }
```

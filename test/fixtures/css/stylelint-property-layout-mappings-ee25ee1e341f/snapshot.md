## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] number[17,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="MARGIN-LEFT" name[4,15] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:0}
```

## prints {"mode":"copy"}: code

```
a { MARGIN-LEFT: 0; }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="font" name[4,8] value[10,15]
      value: Ident[10,15] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:serif}
```

## prints {"mode":"copy"}: code

```
a { font: serif; }
```

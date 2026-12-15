## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Ident[18,22] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: auto;
}

```

## prints {"mode":"minify"}: code

```
a{padding-left:auto}
```

## prints {"mode":"copy"}: code

```
a { padding-left: auto; }
```

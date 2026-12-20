## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="no-background" name[4,17] value[19,23]
      value: Ident[19,23] value="sure"
```

## prints {"mode":"beautify"}: code

```
a {
  no-background: sure;
}

```

## prints {"mode":"minify"}: code

```
a{no-background:sure}
```

## prints {"mode":"copy"}: code

```
a { no-background: sure; }
```

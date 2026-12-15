## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="appearance" name[4,14] value[16,25]
      value: Ident[16,25] value="textfield"
```

## prints {"mode":"beautify"}: code

```
a {
  appearance: textfield;
}

```

## prints {"mode":"minify"}: code

```
a{appearance:textfield}
```

## prints {"mode":"copy"}: code

```
a { appearance: textfield; }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="color" name[4,9] value[11,22]
      value: Ident[11,22] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  color: transparent;
}

```

## prints {"mode":"minify"}: code

```
a{color:#0000}
```

## prints {"mode":"copy"}: code

```
a { color: transparent; }
```

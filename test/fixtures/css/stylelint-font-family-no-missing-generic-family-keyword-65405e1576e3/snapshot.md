## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="font-family" name[4,15] value[17,22]
      value: Ident[17,22] value="Times"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Times;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Times}
```

## prints {"mode":"copy"}: code

```
a { font-family: Times; }
```

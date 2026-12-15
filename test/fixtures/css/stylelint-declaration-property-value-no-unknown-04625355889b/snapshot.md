## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="font-size" name[4,13] value[15,21]
      value: Ident[15,21] value="larger"
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: larger;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:larger}
```

## prints {"mode":"copy"}: code

```
a { font-size: larger; }
```

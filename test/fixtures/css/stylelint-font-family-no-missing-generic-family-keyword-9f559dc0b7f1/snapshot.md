## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="font" name[4,8] value[10,21]
      value: Ident[10,21] value="message-box"
```

## prints {"mode":"beautify"}: code

```
a {
  font: message-box;
}

```

## prints {"mode":"minify"}: code

```
a{font:message-box}
```

## prints {"mode":"copy"}: code

```
a { font: message-box; }
```

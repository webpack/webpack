## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[15,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,14] value="first-letter"
    prelude[3]: Whitespace[14,15] value=" "
    declarations: Declaration[17,28] name="color" name[17,22] value[24,28]
      value: Ident[24,28] value="pink"
```

## prints {"mode":"beautify"}: code

```
a:first-letter {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:first-letter{color:pink}
```

## prints {"mode":"copy"}: code

```
a:first-letter { color: pink; }
```

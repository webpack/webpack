## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[16,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,15] value="first-letter"
    prelude[4]: Whitespace[15,16] value=" "
    declarations: Declaration[18,29] name="color" name[18,23] value[25,29]
      value: Ident[25,29] value="pink"
```

## prints {"mode":"beautify"}: code

```
a::first-letter {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a:first-letter{color:pink}
```

## prints {"mode":"copy"}: code

```
a::first-letter { color: pink; }
```

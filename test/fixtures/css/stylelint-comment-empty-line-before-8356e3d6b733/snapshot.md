## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,29|6,27|4,6]/* whitespace[29,32] comment[32,45|34,43|32,34]/* whitespace[45,48] ident[48,53] colon[53,54] whitespace[54,55] ident[55,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[48,59] name="color" name[48,53] value[55,59]
      value: Ident[55,59] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  /* shared-line comment */
  /* comment */
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```
a { /* shared-line comment */
  /* comment */
  color: pink;
}
```

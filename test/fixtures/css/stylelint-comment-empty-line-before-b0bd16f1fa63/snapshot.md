## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,29|6,27|4,6]/* whitespace[29,33] comment[33,46|35,44|33,35]/* whitespace[46,49] ident[49,54] colon[54,55] whitespace[55,56] ident[56,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[49,60] name="color" name[49,54] value[56,60]
      value: Ident[56,60] value="pink"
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

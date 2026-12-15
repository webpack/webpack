## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,7] comment[7,20|9,18|7,9]/* whitespace[20,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[23,34] name="color" name[23,28] value[30,34]
      value: Ident[30,34] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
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
a {

  /* comment */
  color: pink;
}
```

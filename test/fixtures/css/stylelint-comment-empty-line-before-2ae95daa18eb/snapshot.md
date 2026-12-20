## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* whitespace[7,8] comment[8,15|10,13|8,10]/* whitespace[15,16] comment[16,23|18,21|16,18]/* whitespace[23,24] ident[24,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[7,32]
  rules: QualifiedRule[24,32] block[29,32]
    prelude[0]: Ident[24,28] value="body"
    prelude[1]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
/* a */
/* b */
/* c */
body {
}

```

## prints {"mode":"copy"}: code

```
/* a */
/* b */
/* c */
body {
}
```

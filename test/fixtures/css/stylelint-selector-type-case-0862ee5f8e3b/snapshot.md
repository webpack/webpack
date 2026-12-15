## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,15|4,13|2,4]/* whitespace[15,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Whitespace[15,17] value="\n "
    prelude[3]: Ident[17,18] value="B"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a /*comments */
B {
}

```

## prints {"mode":"copy"}: code

```
a /*comments */
 B {}
```

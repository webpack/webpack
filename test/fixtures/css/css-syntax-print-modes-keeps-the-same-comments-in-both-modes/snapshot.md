## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] comment[22,32|24,30|22,24]/* end=32
```

## parses: tree

```
Stylesheet[9,32]
  rules: QualifiedRule[9,22] block[11,22]
    prelude[0]: Delim[9,10] value="."
    prelude[1]: Ident[10,11] value="a"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
/*!keep*/
.a {
  color: red;
} /* drop */

```

## prints {"mode":"minify"}: code

```
/*!keep*/.a{color:red}
```

## prints {"mode":"copy"}: code

```
/*!keep*/.a{color:red}/* drop */
```

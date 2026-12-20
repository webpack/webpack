## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,9|4,7|2,4]/* whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value="\t"
    prelude[2]: Whitespace[9,10] value="\n"
    prelude[3]: Ident[10,11] value="b"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a /*raw*/
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a b{color:red}
```

## prints {"mode":"copy"}: code

```
a	/*raw*/
b{color:red}
```

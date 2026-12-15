## tokenizes: tokens

```
comment[0,4|2,2|0,2]/* whitespace[4,5] comment[5,9|7,7|5,7]/* whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[4,22]
  rules: QualifiedRule[10,22] block[11,22]
    prelude: Ident[10,11] value="a"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
/**/ /**/
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
/**/ /**/ a{color:red}
```

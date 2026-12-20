## tokenizes: tokens

```
comment[0,16|2,14|0,2]/* ident[16,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[16,29]
  rules: QualifiedRule[16,29] block[18,29]
    prelude: Ident[16,18] value="h2"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
/*test comment*/
h2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h2{color:red}
```

## prints {"mode":"copy"}: code

```
/*test comment*/h2{color:red}
```

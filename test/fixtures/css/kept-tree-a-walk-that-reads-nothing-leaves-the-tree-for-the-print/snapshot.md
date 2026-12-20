## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* ident[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] whitespace[17,18] end=18
```

## parses: tree

```
Stylesheet[5,18]
  rules: QualifiedRule[5,17] block[6,17]
    prelude: Ident[5,6] value="a"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
/*x*/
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
/*x*/a{color:red}

```

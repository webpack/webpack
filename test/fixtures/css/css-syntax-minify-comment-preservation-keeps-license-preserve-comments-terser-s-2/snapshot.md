## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[13,19]
  rules: QualifiedRule[13,19] block[14,19]
    prelude: Ident[13,14] value="a"
    declarations: Declaration[15,18] name="x" name[15,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
/*@preserve*/
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
/*@preserve*/a{x:1}
```

## prints {"mode":"copy"}: code

```
/*@preserve*/a{x:1}
```

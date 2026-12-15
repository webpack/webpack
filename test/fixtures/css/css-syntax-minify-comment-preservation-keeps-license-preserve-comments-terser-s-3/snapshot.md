## tokenizes: tokens

```
comment[0,14|2,12|0,2]/* ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[14,20]
  rules: QualifiedRule[14,20] block[15,20]
    prelude: Ident[14,15] value="a"
    declarations: Declaration[16,19] name="x" name[16,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
/* @LICENSE */
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
/* @LICENSE */a{x:1}
```

## prints {"mode":"copy"}: code

```
/* @LICENSE */a{x:1}
```

## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* ident[7,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[7,15]
  rules: QualifiedRule[7,15] block[8,15]
    prelude: Ident[7,8] value="a"
    declarations: Declaration[9,14] name="top" name[9,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
/* 中 */
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
a{top:0}
```

## prints {"mode":"copy"}: code

```
/* 中 */a{top:0}
```

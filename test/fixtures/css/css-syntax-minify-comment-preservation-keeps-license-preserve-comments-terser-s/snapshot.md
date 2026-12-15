## tokenizes: tokens

```
comment[0,18|2,16|0,2]/* ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[18,24]
  rules: QualifiedRule[18,24] block[19,24]
    prelude: Ident[18,19] value="a"
    declarations: Declaration[20,23] name="x" name[20,21] value[22,23]
      value: Number[22,23] value=1 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
/* @license MIT */
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
/* @license MIT */a{x:1}
```

## prints {"mode":"copy"}: code

```
/* @license MIT */a{x:1}
```

## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[8,16]
  rules: QualifiedRule[8,16] block[9,16]
    prelude: Ident[8,9] value="a"
    declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
/*! 中 */
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
/*! 中 */a{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";/*! 中 */a{top:0}
```

## prints {"mode":"copy"}: code

```
/*! 中 */a{top:0}
```

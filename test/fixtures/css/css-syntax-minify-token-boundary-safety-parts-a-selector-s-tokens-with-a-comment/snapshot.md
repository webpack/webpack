## tokenizes: tokens

```
ident[0,1] comment[1,5|3,3|1,3]/* ident[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[6,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Ident[5,6] value="b"
    declarations: Declaration[7,10] name="c" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a/**/b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
a/**/b{c:1}
```

## prints {"mode":"copy"}: code

```
a/**/b{c:1}
```

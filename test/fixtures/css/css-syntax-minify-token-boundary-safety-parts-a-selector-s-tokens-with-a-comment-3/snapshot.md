## tokenizes: tokens

```
ident[0,1] comment[1,5|3,3|1,3]/* whitespace[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[7,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[5,6] value=" "
    prelude[2]: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="c" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a/**/ b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
a b{c:1}
```

## prints {"mode":"copy"}: code

```
a/**/ b{c:1}
```

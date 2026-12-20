## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] comment[5,9|7,7|5,7]/* number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="b" name[2,3] value[4,10]
      value[0]: Delim[4,5] value="+"
      value[1]: Number[9,10] value=5 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  b: +/**/5;
}

```

## prints {"mode":"minify"}: code

```
a{b:+/**/5}
```

## prints {"mode":"copy"}: code

```
a{b:+/**/5}
```

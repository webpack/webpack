## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] comment[10,17|12,15|10,12]/* ident[17,22] comment[22,29|24,27|22,24]/* semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="zOom" name[4,8] value[17,22]
      value: Ident[17,22] value="reset"
```

## prints {"mode":"beautify"}: code

```
a {
  zoom: /*qux*/ reset /*baz*/;
}

```

## prints {"mode":"minify"}: code

```
a{zoom:reset}
```

## prints {"mode":"copy"}: code

```
a { zOom: /*qux*/reset/*baz*/; }
```

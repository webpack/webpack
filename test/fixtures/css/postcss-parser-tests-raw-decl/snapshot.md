## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,12] comment[12,19|14,17|12,14]/* whitespace[19,20] ident[20,21] whitespace[21,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="color" name[4,9] value[11,21]
      value[0]: Ident[11,12] value="a"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,21] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: a/* ; */ b;
}

```

## prints {"mode":"minify"}: code

```
a{color:a b}
```

## prints {"mode":"copy"}: code

```
a { color: a/* ; */ b  ; }

```

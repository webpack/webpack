## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,7] comment[7,12|9,10|7,9]/* left-parenthesis[12,13] ident[13,14] right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[6,15]
      value[0]: Ident[6,7] value="a"
      value[1]: SimpleBlock[12,15] value="("
        value: Ident[13,14] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a/*c*/(b);
}

```

## prints {"mode":"minify"}: code

```
a{--x:a (b)}
```

## prints {"mode":"copy"}: code

```
a{--x:a/*c*/(b)}
```

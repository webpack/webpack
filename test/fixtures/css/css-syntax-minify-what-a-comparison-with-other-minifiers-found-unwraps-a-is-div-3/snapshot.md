## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[5,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,5] value="div"
    declarations: Declaration[6,9] name="x" name[6,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a div {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a div{x:1}
```

## prints {"mode":"copy"}: code

```
a div{x:1}
```

## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[5,10]
    prelude[0]: Ident[0,3] value="--a"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,5] value="b"
    declarations: Declaration[6,9] name="x" name[6,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
--a b {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
--a b{x:1}
```

## prints {"mode":"copy"}: code

```
--a b{x:1}
```

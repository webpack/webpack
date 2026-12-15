## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,11] block[4,11]
      prelude[0]: Delim[2,3] value=">"
      prelude[1]: Ident[3,4] value="b"
      declarations: Declaration[5,10] name="top" name[5,8] value[9,10]
        value: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  > b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{>b{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a>b{top:0}
```

## prints {"mode":"copy"}: code

```
a{>b{top:0}}
```

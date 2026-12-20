## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] delim[3,4] whitespace[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[3,13] block[6,13]
      prelude[0]: Delim[3,4] value=">"
      prelude[1]: Whitespace[4,5] value=" "
      prelude[2]: Ident[5,6] value="b"
      declarations: Declaration[7,12] name="top" name[7,10] value[11,12]
        value: Number[11,12] value=0 integer value[11,12]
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
a{ > b{top:0}}
```

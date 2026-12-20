## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,12] block[5,12]
      prelude[0]: Delim[2,3] value="|"
      prelude[1]: Delim[3,4] value="|"
      prelude[2]: Ident[4,5] value="b"
      declarations: Declaration[6,11] name="top" name[6,9] value[10,11]
        value: Number[10,11] value=0 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  ||b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{||b{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a ||b{top:0}
```

## prints {"mode":"copy"}: code

```
a{||b{top:0}}
```

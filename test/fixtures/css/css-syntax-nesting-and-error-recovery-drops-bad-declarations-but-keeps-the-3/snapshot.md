## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] semicolon[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[3,9] block[4,9]
      prelude: Ident[3,4] value="b"
      declarations: Declaration[5,8] name="x" name[5,6] value[7,8]
        value: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{x:1}}
```

## prints {"mode":"copy"}: code

```
a{ b{x:1}; }
```

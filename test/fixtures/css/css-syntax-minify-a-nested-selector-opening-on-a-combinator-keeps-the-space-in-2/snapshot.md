## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,10] block[3,10]
      prelude: Ident[2,3] value="b"
      declarations: Declaration[4,9] name="top" name[4,7] value[8,9]
        value: Number[8,9] value=0 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a b{top:0}
```

## prints {"mode":"copy"}: code

```
a{b{top:0}}
```

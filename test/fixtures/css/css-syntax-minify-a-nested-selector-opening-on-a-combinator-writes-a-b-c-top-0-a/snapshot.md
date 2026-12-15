## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] right-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,14] block[4,14]
      prelude[0]: Delim[2,3] value="~"
      prelude[1]: Ident[3,4] value="b"
      rules: QualifiedRule[5,13] block[6,13]
        prelude: Ident[5,6] value="c"
        declarations: Declaration[7,12] name="top" name[7,10] value[11,12]
          value: Number[11,12] value=0 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  ~ b {
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{~b{c{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(a~b) c{top:0}
```

## prints {"mode":"copy"}: code

```
a{~b{c{top:0}}}
```

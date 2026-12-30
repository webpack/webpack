## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] delim[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] right-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,17] block[3,17]
      prelude: Ident[2,3] value="d"
      rules: QualifiedRule[4,16] block[6,16]
        prelude[0]: Delim[4,5] value="~"
        prelude[1]: Ident[5,6] value="b"
        rules: QualifiedRule[7,15] block[8,15]
          prelude: Ident[7,8] value="c"
          declarations: Declaration[9,14] name="top" name[9,12] value[13,14]
            value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  d {
    ~ b {
      c {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{d{~b{c{top:0}}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(:is(a d)~b) c{top:0}
```

## prints {"mode":"copy"}: code

```
a{d{~b{c{top:0}}}}
```

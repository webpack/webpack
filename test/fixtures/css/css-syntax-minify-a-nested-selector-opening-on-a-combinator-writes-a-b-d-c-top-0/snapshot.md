## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] comma[3,4] delim[4,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,17] block[7,17]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Comma[3,4] value=","
      prelude[2]: Delim[4,5] value="&"
      prelude[3]: Delim[5,6] value="~"
      prelude[4]: Ident[6,7] value="d"
      rules: QualifiedRule[8,16] block[9,16]
        prelude: Ident[8,9] value="c"
        declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
          value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  b,
  & ~ d {
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&~d,b{c{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(a~d,a b) c{top:0}
```

## prints {"mode":"copy"}: code

```
a{b,&~d{c{top:0}}}
```

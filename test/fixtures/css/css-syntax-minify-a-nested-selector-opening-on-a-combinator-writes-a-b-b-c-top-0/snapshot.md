## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,5] comma[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,18] block[8,18]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,5] value="b "
      prelude[2]: Comma[5,6] value=","
      prelude[3]: Delim[6,7] value="~"
      prelude[4]: Ident[7,8] value="b"
      rules: QualifiedRule[9,17] block[10,17]
        prelude: Ident[9,10] value="c"
        declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
          value: Number[15,16] value=0 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  .b ,
  ~ b {
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{.b ,~b{c{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(a .b ,a~b) c{top:0}
```

## prints {"mode":"copy"}: code

```
a{.b ,~b{c{top:0}}}
```

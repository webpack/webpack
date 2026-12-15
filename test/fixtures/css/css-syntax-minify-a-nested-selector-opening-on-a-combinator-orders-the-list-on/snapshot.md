## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] comma[4,5] delim[5,6] ident[6,7] comma[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,16] block[9,16]
      prelude[0]: Delim[2,3] value=">"
      prelude[1]: Ident[3,4] value="b"
      prelude[2]: Comma[4,5] value=","
      prelude[3]: Delim[5,6] value="+"
      prelude[4]: Ident[6,7] value="c"
      prelude[5]: Comma[7,8] value=","
      prelude[6]: Ident[8,9] value="d"
      declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
        value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  > b,
  + c,
  d {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{+c,>b,d{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a d,a+c,a>b{top:0}
```

## prints {"mode":"copy"}: code

```
a{>b,+c,d{top:0}}
```

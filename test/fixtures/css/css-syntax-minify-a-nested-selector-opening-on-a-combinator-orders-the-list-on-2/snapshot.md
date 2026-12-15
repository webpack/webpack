## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] left-curly-bracket[3,4] delim[4,5] ident[5,6] comma[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[3,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="e"
    rules: QualifiedRule[4,16] block[9,16]
      prelude[0]: Delim[4,5] value=">"
      prelude[1]: Ident[5,6] value="b"
      prelude[2]: Comma[6,7] value=","
      prelude[3]: Delim[7,8] value="+"
      prelude[4]: Ident[8,9] value="c"
      declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
        value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a,
e {
  > b,
  + c {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a,e{+c,>b{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(a,e)+c,:is(a,e)>b{top:0}
```

## prints {"mode":"copy"}: code

```
a,e{>b,+c{top:0}}
```

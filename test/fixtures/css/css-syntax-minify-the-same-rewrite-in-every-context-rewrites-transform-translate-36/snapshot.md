## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,26|16,25] dimension[26,30|26,27|27,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,32] block[5,32]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,31] name="transform" name[6,15] value[16,31]
        value: Function[16,31] name="translate" name[16,25]
          value: Dimension[26,30] name="rem" value=1 integer name[27,30] value[26,27]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translate(1rem)}}
```

## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,26|16,25] dimension[26,29|26,27|27,29]integer comma[29,30] dimension[30,34|30,32|32,34]integer right-parenthesis[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,36] block[5,36]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,35] name="transform" name[6,15] value[16,35]
        value: Function[16,35] name="translate" name[16,25]
          value[0]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
          value[1]: Comma[29,30] value=","
          value[2]: Dimension[30,34] name="vw" value=-2 integer name[32,34] value[30,32]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translate(1px,-2vw)}}
```

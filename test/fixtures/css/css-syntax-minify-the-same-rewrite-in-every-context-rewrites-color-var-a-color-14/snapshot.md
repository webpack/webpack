## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] semicolon[20,21] ident[21,26] colon[26,27] function[27,31|27,30] ident[31,34] right-parenthesis[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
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
      declarations[0]: Declaration[6,20] name="color" name[6,11] value[12,20]
        value: Function[12,20] name="var" name[12,15]
          value: Ident[16,19] value="--a"
      declarations[1]: Declaration[21,35] name="color" name[21,26] value[27,35]
        value: Function[27,35] name="var" name[27,30]
          value: Ident[31,34] value="--b"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{color:var(--a);color:var(--b)}}
```

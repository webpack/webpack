## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,21] block[5,21]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,20] name="color" name[6,11] value[12,20]
        value: Function[12,20] name="var" name[12,15]
          value: Ident[16,19] value="--b"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{color:var(--b)}}
```

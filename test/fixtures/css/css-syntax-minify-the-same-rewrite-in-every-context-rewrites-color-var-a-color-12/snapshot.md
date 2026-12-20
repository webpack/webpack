## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] function[25,29|25,28] ident[29,32] right-parenthesis[32,33] semicolon[33,34] ident[34,39] colon[39,40] function[40,44|40,43] ident[44,47] right-parenthesis[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="starting-style" name[1,15] block[15,50]
    rules: QualifiedRule[16,49] block[18,49]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,33] name="color" name[19,24] value[25,33]
        value: Function[25,33] name="var" name[25,28]
          value: Ident[29,32] value="--a"
      declarations[1]: Declaration[34,48] name="color" name[34,39] value[40,48]
        value: Function[40,48] name="var" name[40,43]
          value: Ident[44,47] value="--b"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{color:var(--a);color:var(--b)}}
```

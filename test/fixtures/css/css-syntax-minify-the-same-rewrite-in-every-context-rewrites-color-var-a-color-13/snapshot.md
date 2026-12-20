## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] function[25,29|25,28] ident[29,32] right-parenthesis[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="starting-style" name[1,15] block[15,35]
    rules: QualifiedRule[16,34] block[18,34]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,33] name="color" name[19,24] value[25,33]
        value: Function[25,33] name="var" name[25,28]
          value: Ident[29,32] value="--b"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{color:var(--b)}}
```

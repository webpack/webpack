## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] function[27,31|27,30] ident[31,50] right-parenthesis[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="starting-style" name[1,15] block[15,53]
    rules: QualifiedRule[16,52] block[18,52]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,51] name="padding" name[19,26] value[27,51]
        value: Function[27,51] name="env" name[27,30]
          value: Ident[31,50] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{padding:env(safe-area-inset-top)}}
```

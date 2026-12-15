## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,25] colon[25,26] function[26,30|26,29] ident[30,49] right-parenthesis[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,51] block[5,51]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,17] name="padding" name[6,13] value[14,17]
        value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      declarations[1]: Declaration[18,50] name="padding" name[18,25] value[26,50]
        value: Function[26,50] name="env" name[26,29]
          value: Ident[30,49] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{padding:1px;padding:env(safe-area-inset-top)}}
```

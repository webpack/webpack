## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] function[14,18|14,17] ident[18,37] right-parenthesis[37,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,39] block[5,39]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,38] name="padding" name[6,13] value[14,38]
        value: Function[14,38] name="env" name[14,17]
          value: Ident[18,37] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{padding:env(safe-area-inset-top)}}
```

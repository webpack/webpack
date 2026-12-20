## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,11] colon[11,12] ident[12,26] delim[26,27] ident[27,36] semicolon[36,37] ident[37,45] colon[45,46] ident[46,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,36] name="position" important name[3,11] value[12,26]
      value: Ident[12,26] value="-webkit-sticky"
    declarations[1]: Declaration[37,52] name="position" name[37,45] value[46,52]
      value: Ident[46,52] value="sticky"
```

## prints {"mode":"beautify"}: code

```
.a {
  position: -webkit-sticky !important;
  position: sticky;
}

```

## prints {"mode":"minify"}: code

```
.a{position:-webkit-sticky!important;position:sticky}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{position:-webkit-sticky!important;position:sticky}
```

## prints {"mode":"copy"}: code

```
.a{position:-webkit-sticky!important;position:sticky}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] hash[13,18|14,18] delim[18,19] ident[19,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background" important name[2,12] value[13,18]
      value: Hash[13,18] value="0000" name[14,18]
```

## prints {"mode":"beautify"}: code

```
a {
  background: #0000 !important;
}

```

## prints {"mode":"minify"}: code

```
a{background:none!important}
```

## prints {"mode":"copy"}: code

```
a{background:#0000!important}
```

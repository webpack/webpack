## tokenizes: tokens

```
at-keyword[0,5|1,5] colon[5,6] ident[6,11] colon[11,12] ident[12,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="page" name[1,5] block[18,20]
    prelude[0]: Colon[5,6] value=":"
    prelude[1]: Ident[6,11] value="blank"
    prelude[2]: Colon[11,12] value=":"
    prelude[3]: Ident[12,17] value="first"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@page:blank:first {
}

```

## prints {"mode":"minify"}: code

```
@page:blank:first{}
```

## prints {"mode":"copy"}: code

```
@page:blank:first {}
```

## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,12] colon[12,13] ident[13,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="page" name[1,5] block[18,20]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,12] value="blank"
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Ident[13,17] value="left"
    prelude[5]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@page :blank:left {
}

```

## prints {"mode":"minify"}: code

```
@page :blank:left{}
```

## prints {"mode":"copy"}: code

```
@page :blank:left {}
```

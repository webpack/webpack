## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="page" name[1,5] block[13,15]
    prelude[0]: Whitespace[5,6] value="\n"
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,12] value="first"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
@page :first {
}

```

## prints {"mode":"minify"}: code

```
@page :first{}
```

## prints {"mode":"copy"}: code

```
@page
:first {}
```

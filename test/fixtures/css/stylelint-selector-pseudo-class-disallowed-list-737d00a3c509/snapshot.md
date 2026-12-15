## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,7] ident[7,10] colon[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="page" name[1,5] block[17,19]
    prelude[0]: Whitespace[5,7] value="  "
    prelude[1]: Ident[7,10] value="qux"
    prelude[2]: Colon[10,11] value=":"
    prelude[3]: Ident[11,16] value="first"
    prelude[4]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@page qux:first {
}

```

## prints {"mode":"minify"}: code

```
@page qux:first{}
```

## prints {"mode":"copy"}: code

```
@page  qux:first {}
```

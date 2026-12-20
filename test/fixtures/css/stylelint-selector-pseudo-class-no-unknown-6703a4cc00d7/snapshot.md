## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,9] colon[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="page" name[1,5] block[16,18]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,9] value="bar"
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Ident[10,15] value="verso"
    prelude[4]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
@page bar:verso {
}

```

## prints {"mode":"minify"}: code

```
@page bar:verso{}
```

## prints {"mode":"copy"}: code

```
@page bar:verso {}
```

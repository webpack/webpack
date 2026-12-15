## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,9] colon[9,10] ident[10,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="page" name[1,5] block[15,17]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,9] value="foo"
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Ident[10,14] value="left"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@page foo:left {
}

```

## prints {"mode":"minify"}: code

```
@page foo:left{}
```

## prints {"mode":"copy"}: code

```
@page foo:left {}
```

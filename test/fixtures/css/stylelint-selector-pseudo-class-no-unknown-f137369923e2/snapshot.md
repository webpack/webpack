## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,9] colon[9,10] ident[10,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="page" name[1,5] block[18,21]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,9] value="foo"
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Ident[10,17] value="unknown"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@page foo:unknown {
}

```

## prints {"mode":"minify"}: code

```
@page foo:unknown{}
```

## prints {"mode":"copy"}: code

```
@page foo:unknown { }
```

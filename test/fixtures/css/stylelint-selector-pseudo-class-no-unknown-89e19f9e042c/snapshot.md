## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="page" name[1,5] block[15,18]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,14] value="unknown"
    prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@page :unknown {
}

```

## prints {"mode":"minify"}: code

```
@page :unknown{}
```

## prints {"mode":"copy"}: code

```
@page :unknown { }
```

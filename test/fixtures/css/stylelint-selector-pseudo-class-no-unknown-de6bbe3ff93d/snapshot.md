## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,12] colon[12,13] ident[13,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="page" name[1,5] block[21,24]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,12] value="blank"
    prelude[3]: Colon[12,13] value=":"
    prelude[4]: Ident[13,20] value="unknown"
    prelude[5]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@page :blank:unknown {
}

```

## prints {"mode":"minify"}: code

```
@page :blank:unknown{}
```

## prints {"mode":"copy"}: code

```
@page :blank:unknown { }
```

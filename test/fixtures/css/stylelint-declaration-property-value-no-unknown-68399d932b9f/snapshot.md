## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,14] colon[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="page" name[1,5] block[6,22]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,19] name="margin" name[8,14] value[16,19]
      value: Dimension[16,19] name="cm" value=1 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
@page {
  margin: 1cm;
}

```

## prints {"mode":"minify"}: code

```
@page{margin:1cm}
```

## prints {"mode":"copy"}: code

```
@page { margin: 1cm; }
```

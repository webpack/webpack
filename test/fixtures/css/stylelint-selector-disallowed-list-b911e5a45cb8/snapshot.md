## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[5,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,17] name="--baz" name[7,12] value[14,17]
      value: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
.bar {
  --baz: 1px;
}

```

## prints {"mode":"minify"}: code

```
.bar{--baz:1px}
```

## prints {"mode":"copy"}: code

```
.bar { --baz: 1px; }
```

## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,12] colon[12,13] whitespace[13,14] dimension[14,19|14,17|17,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
```

## parses: errors

```
warning[19,20]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.foo {
  *wdth: 100px;
}

```

## prints {"mode":"minify"}: code

```
.foo{*wdth: 100px}
```

## prints {"mode":"copy"}: code

```
.foo { *wdth: 100px; }
```

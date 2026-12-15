## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,20|15,18|18,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[5,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
```

## parses: errors

```
warning[20,21]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.foo {
  *width: 100px;
}

```

## prints {"mode":"minify"}: code

```
.foo{*width: 100px}
```

## prints {"mode":"copy"}: code

```
.foo { *width: 100px; }
```

## tokenizes: tokens

```
ident[0,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[8,23]
    prelude[0]: Ident[0,7] value="my-type"
    prelude[1]: Whitespace[7,8] value=" "
    declarations: Declaration[10,20] name="--foo" name[10,15] value[17,20]
      value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
my-type {
  --foo: 1px;
}

```

## prints {"mode":"minify"}: code

```
my-type{--foo:1px}
```

## prints {"mode":"copy"}: code

```
my-type { --foo: 1px; }
```

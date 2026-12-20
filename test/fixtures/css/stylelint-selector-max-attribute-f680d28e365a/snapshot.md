## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,8] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[10,25]
    prelude[0]: SimpleBlock[0,9] value="["
      value: Ident[1,8] value="my-attr"
    prelude[1]: Whitespace[9,10] value=" "
    declarations: Declaration[12,22] name="--foo" name[12,17] value[19,22]
      value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
[my-attr] {
  --foo: 1px;
}

```

## prints {"mode":"minify"}: code

```
[my-attr]{--foo:1px}
```

## prints {"mode":"copy"}: code

```
[my-attr] { --foo: 1px; }
```

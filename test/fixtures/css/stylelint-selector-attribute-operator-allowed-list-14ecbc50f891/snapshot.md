## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[6,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,18] name="--foo" name[8,13] value[15,18]
      value: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo: 1px;
}

```

## prints {"mode":"minify"}: code

```
:root{--foo:1px}
```

## prints {"mode":"copy"}: code

```
:root { --foo: 1px; }
```

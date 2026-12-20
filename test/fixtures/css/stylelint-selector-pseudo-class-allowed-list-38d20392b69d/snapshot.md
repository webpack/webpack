## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] colon[3,4] ident[4,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,10] value="global"
    prelude[5]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
:global {
}

```

## prints {"mode":"copy"}: code

```
a,
:global {}
```

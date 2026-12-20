## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,9] comma[9,10] whitespace[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,3] value="svg"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,9] value="hkern"
    prelude[3]: Comma[9,10] value=","
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Ident[11,16] value="vkern"
    prelude[6]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
svg hkern,
vkern {
}

```

## prints {"mode":"copy"}: code

```
svg hkern, vkern {}
```

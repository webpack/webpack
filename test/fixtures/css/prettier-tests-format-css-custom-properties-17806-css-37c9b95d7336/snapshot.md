## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] ident[10,13] colon[13,14] whitespace[14,15] comma[15,16] whitespace[16,17] hash[17,21|18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,24] block[6,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[10,21] name="--l" name[10,13] value[15,21]
      value[0]: Comma[15,16] value=","
      value[1]: Whitespace[16,17] value=" "
      value[2]: Hash[17,21] value="000" name[18,21]
```

## prints {"mode":"beautify"}: code

```
:root {
  --l: , #000;
}
```

## prints {"mode":"minify"}: code

```
:root{--l:,#000}
```

## prints {"mode":"copy"}: code

```
:root {
  --l: , #000;
}

```

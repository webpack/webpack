## tokenizes: tokens

```
ident[0,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,28] colon[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[5,34]
    prelude[0]: Ident[0,4] value="html"
    prelude[1]: Whitespace[4,5] value=" "
    declarations: Declaration[7,33] name="--custom-property-set" name[7,28] value[30,32]
      value: SimpleBlock[30,32] value="{"
```

## prints {"mode":"beautify"}: code

```
html {
  --custom-property-set: {};
}

```

## prints {"mode":"minify"}: code

```
html{--custom-property-set:{}}
```

## prints {"mode":"copy"}: code

```
html { --custom-property-set: {} }
```

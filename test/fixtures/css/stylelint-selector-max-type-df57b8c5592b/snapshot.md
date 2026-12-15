## tokenizes: tokens

```
ident[0,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,31] colon[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[8,37]
    prelude[0]: Ident[0,7] value="my-type"
    prelude[1]: Whitespace[7,8] value=" "
    declarations: Declaration[10,36] name="--custom-property-set" name[10,31] value[33,35]
      value: SimpleBlock[33,35] value="{"
```

## prints {"mode":"beautify"}: code

```
my-type {
  --custom-property-set: {};
}

```

## prints {"mode":"minify"}: code

```
my-type{--custom-property-set:{}}
```

## prints {"mode":"copy"}: code

```
my-type { --custom-property-set: {} }
```

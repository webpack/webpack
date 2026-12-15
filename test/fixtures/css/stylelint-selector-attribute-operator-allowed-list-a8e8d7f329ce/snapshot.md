## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,29] colon[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[6,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,34] name="--custom-property-set" name[8,29] value[31,33]
      value: SimpleBlock[31,33] value="{"
```

## prints {"mode":"beautify"}: code

```
:root {
  --custom-property-set: {};
}

```

## prints {"mode":"minify"}: code

```
:root{--custom-property-set:{}}
```

## prints {"mode":"copy"}: code

```
:root { --custom-property-set: {} }
```

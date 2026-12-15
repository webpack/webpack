## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,8] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,33] colon[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[10,39]
    prelude[0]: SimpleBlock[0,9] value="["
      value: Ident[1,8] value="my-attr"
    prelude[1]: Whitespace[9,10] value=" "
    declarations: Declaration[12,38] name="--custom-property-set" name[12,33] value[35,37]
      value: SimpleBlock[35,37] value="{"
```

## prints {"mode":"beautify"}: code

```
[my-attr] {
  --custom-property-set: {};
}

```

## prints {"mode":"minify"}: code

```
[my-attr]{--custom-property-set:{}}
```

## prints {"mode":"copy"}: code

```
[my-attr] { --custom-property-set: {} }
```

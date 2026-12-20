## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] number[23,24]integer whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="--custom-property" name[4,21] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: 1;
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:1}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: 1 }
```

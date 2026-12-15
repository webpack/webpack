## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,32] comma[32,33] whitespace[33,34] ident[34,51] right-parenthesis[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="color" name[4,9] value[11,52]
      value: Function[11,52] name="var" name[11,14]
        value[0]: Ident[15,32] value="--custom-property"
        value[1]: Comma[32,33] value=","
        value[2]: Whitespace[33,34] value=" "
        value[3]: Ident[34,51] value="--custom-property"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--custom-property, --custom-property);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--custom-property,--custom-property)}
```

## prints {"mode":"copy"}: code

```
a { color: var(--custom-property, --custom-property) }
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,18|15,17]integer comma[18,19] whitespace[19,20] dimension[20,24|20,22|22,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="--foo" name[4,9] value[11,25]
      value: Function[11,25] name="min" name[11,14]
        value[0]: Percentage[15,18] value=50 integer value[15,17]
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Dimension[20,24] name="px" value=10 integer name[22,24] value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: min(50%, 10px);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:min(50%,10px)}
```

## prints {"mode":"copy"}: code

```
a { --foo: min(50%, 10px); }
```

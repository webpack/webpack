## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] hash[21,25|22,25]# whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="font-feature-values" name[1,20] block[26,28]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Hash[21,25] value="foo" id name[22,25]
    prelude[2]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@font-feature-values #foo {
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values #foo{}
```

## prints {"mode":"copy"}: code

```
@font-feature-values #foo {}
```

## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="layer" name[1,6] block[12,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="test"
    prelude[2]: Whitespace[11,12] value=" "
    rules: QualifiedRule[14,25] block[23,25]
      prelude[0]: Ident[14,22] value="selector"
      prelude[1]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer test {
  selector {
  }
}

```

## prints {"mode":"minify"}: code

```
@layer test{}
```

## prints {"mode":"copy"}: code

```
@layer test { selector {} }
```

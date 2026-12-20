## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="layer" name[1,6] block[7,22]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,20] block[18,20]
      prelude[0]: Ident[9,17] value="selector"
      prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer {
  selector {
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{}
```

## prints {"mode":"copy"}: code

```
@layer { selector {} }
```

## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="property" name[1,9] block[17,19]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,16] value="--foo-"
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@property --foo- {
}

```

## prints {"mode":"minify"}: code

```
@property --foo-{}
```

## prints {"mode":"copy"}: code

```
@property --foo- {}
```

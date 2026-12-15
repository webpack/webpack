## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] comma[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="property" name[1,9] block[23,25]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,22] value="--bar"
    prelude[5]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@property --foo, --bar {
}

```

## prints {"mode":"minify"}: code

```
@property --foo,--bar{}
```

## prints {"mode":"copy"}: code

```
@property --foo, --bar {}
```

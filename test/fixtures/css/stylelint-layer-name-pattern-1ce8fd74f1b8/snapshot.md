## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="layer" name[1,6] block[16,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
    prelude[2]: Comma[10,11] value=","
    prelude[3]: Whitespace[11,12] value=" "
    prelude[4]: Ident[12,15] value="Bar"
    prelude[5]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer foo, Bar {
}

```

## prints {"mode":"minify"}: code

```
@layer foo,Bar{}
```

## prints {"mode":"copy"}: code

```
@layer foo, Bar {}
```

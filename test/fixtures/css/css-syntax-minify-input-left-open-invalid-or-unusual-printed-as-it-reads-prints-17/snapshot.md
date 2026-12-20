## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="layer" name[1,6] block[8,9]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
```

## prints {"mode":"beautify"}: code

```
@layer x {
}

```

## prints {"mode":"minify"}: code

```
@layer x{}
```

## prints {"mode":"copy"}: code

```
@layer x{
```

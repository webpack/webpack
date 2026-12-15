## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="layer" name[1,6] block[11,13]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="bar"
    prelude[2]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer bar {
}

```

## prints {"mode":"minify"}: code

```
@layer bar{}
```

## prints {"mode":"copy"}: code

```
@layer bar {}
```

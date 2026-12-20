## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="page" name[1,5] block[10,12]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,9] value="foo"
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
@page foo {
}

```

## prints {"mode":"minify"}: code

```
@page foo{}
```

## prints {"mode":"copy"}: code

```
@page foo {}
```

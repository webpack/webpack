## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] semicolon[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,9] name="test" name[1,5]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,7] value="a"
    prelude[2]: Whitespace[7,8] value=" "
    prelude[3]: Ident[8,9] value="b"
```

## prints {"mode":"beautify"}: code

```
@test a b;

```

## prints {"mode":"minify"}: code

```
@test a b;
```

## prints {"mode":"copy"}: code

```
@test a b;
```

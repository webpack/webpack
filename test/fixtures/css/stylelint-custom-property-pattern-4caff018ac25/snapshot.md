## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="property" name[1,9] block[20,22]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,19] value="--Foo-bar"
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@property --Foo-bar {
}

```

## prints {"mode":"minify"}: code

```
@property --Foo-bar{}
```

## prints {"mode":"copy"}: code

```
@property --Foo-bar {}
```

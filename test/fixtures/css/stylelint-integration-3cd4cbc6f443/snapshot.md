## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] number[9,12]integer whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="example" name[1,8] block[13,15]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: Number[9,12] value=123 integer value[9,12]
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
@example 123 {
}

```

## prints {"mode":"minify"}: code

```
@example 123{}
```

## prints {"mode":"copy"}: code

```
@example 123 {}
```

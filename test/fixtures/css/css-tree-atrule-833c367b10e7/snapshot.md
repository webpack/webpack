## tokenizes: tokens

```
at-keyword[0,5|1,5] left-curly-bracket[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: AtRule[0,7] name="test" name[1,5] block[5,7]
```

## prints {"mode":"beautify"}: code

```
@test {
}

```

## prints {"mode":"minify"}: code

```
@test{}
```

## prints {"mode":"copy"}: code

```
@test{}
```

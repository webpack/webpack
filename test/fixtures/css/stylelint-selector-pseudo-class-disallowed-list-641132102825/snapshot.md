## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,8] name="page" name[1,5] block[6,8]
    prelude: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
@page {
}

```

## prints {"mode":"minify"}: code

```
@page{}
```

## prints {"mode":"copy"}: code

```
@page {}
```

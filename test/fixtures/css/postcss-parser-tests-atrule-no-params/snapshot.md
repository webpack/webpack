## tokenizes: tokens

```
at-keyword[0,5|1,5] left-curly-bracket[5,6] whitespace[6,7] right-curly-bracket[7,8] whitespace[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,8] name="page" name[1,5] block[5,8]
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
@page{ }

```

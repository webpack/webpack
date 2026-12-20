## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] whitespace[4,5] number[5,6]integer right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[6,7]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  $: 1;
}

```

## prints {"mode":"minify"}: code

```
a{$: 1}
```

## prints {"mode":"copy"}: code

```
a{$: 1}
```

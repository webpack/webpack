## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] function[7,11|7,10] ident[11,17] right-parenthesis[17,18] colon[18,19] whitespace[19,20] dimension[20,24|20,22|22,24]integer whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[5,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
```

## parses: errors

```
warning[25,26]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.foo {
  var(--side): 20px;
}

```

## prints {"mode":"minify"}: code

```
.foo{var(--side): 20px}
```

## prints {"mode":"copy"}: code

```
.foo { var(--side): 20px }
```

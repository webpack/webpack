## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] delim[3,4] function[4,13|4,12] right-parenthesis[13,14] semicolon[14,15] right-curly-bracket[15,16] whitespace[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## parses: errors

```
warning[14,15]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  .bordered();
}

```

## prints {"mode":"minify"}: code

```
a{.bordered()}
```

## prints {"mode":"copy"}: code

```
a {.bordered();}

```

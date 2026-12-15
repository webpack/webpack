## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,26] semicolon[26,27] ident[27,42] colon[42,43] function[43,47|43,46] ident[47,50] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="text-decoration" name[2,17] value[18,26]
      value: Ident[18,26] value="overline"
    declarations[1]: Declaration[27,51] name="text-decoration" name[27,42] value[43,51]
      value: Function[43,51] name="var" name[43,46]
        value: Ident[47,50] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: overline;
  text-decoration: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:overline;text-decoration:var(--x)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:overline;text-decoration:var(--x)}
```

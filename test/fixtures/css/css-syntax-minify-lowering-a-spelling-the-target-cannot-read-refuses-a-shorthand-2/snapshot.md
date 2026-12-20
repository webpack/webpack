## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] whitespace[18,19] ident[19,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="place-items" name[2,13] value[14,25]
      value[0]: Ident[14,18] value="left"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,25] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  place-items: left center;
}

```

## prints {"mode":"minify"}: code

```
a{place-items:left center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 45"]}}: code

```
a{place-items:left center}
```

## prints {"mode":"copy"}: code

```
a{place-items:left center}
```

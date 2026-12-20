## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] whitespace[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="place-items" name[2,13] value[14,26]
      value[0]: Ident[14,20] value="center"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,26] value="start"
```

## prints {"mode":"beautify"}: code

```
a {
  place-items: center start;
}

```

## prints {"mode":"minify"}: code

```
a{place-items:center start}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 45"]}}: code

```
a{align-items:center;justify-items:start}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 58"]}}: code

```
a{align-items:center;justify-items:start}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
a{place-items:center start}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 59"]}}: code

```
a{place-items:center start}
```

## prints {"mode":"copy"}: code

```
a{place-items:center start}
```

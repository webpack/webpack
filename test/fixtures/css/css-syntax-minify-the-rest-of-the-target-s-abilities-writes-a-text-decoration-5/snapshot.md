## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="text-decoration" name[2,17] value[18,34]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,34] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 56"]}}: code

```
a{text-decoration:underline;text-decoration-style:dotted}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 57"]}}: code

```
a{text-decoration:underline dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline dotted}
```

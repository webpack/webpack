## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,32|11,31] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="content" name[2,9] value[10,32]
      value: String[10,32] value="has 'both' and \"q\"" value[11,31]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "has 'both' and \"q\"";
}

```

## prints {"mode":"minify"}: code

```
a{content:"has 'both' and \"q\""}
```

## prints {"mode":"copy"}: code

```
a{content:"has 'both' and \"q\""}
```

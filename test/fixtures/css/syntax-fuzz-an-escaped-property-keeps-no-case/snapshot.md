## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,12] colon[12,13] ident[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[0,14]
    declarations: Declaration[1,14] name="flex-wrap" name[1,12] value[13,14]
      value: Ident[13,14] value="N"
```

## prints {"mode":"beautify"}: code

```
 {
  \66lex-wrap: n;
}

```

## prints {"mode":"minify"}: code

```
{flex-wrap:n}
```

## prints {"mode":"copy"}: code

```
{\66lex-wrap:N
```

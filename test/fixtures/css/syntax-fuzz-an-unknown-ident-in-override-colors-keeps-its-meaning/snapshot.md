## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,16] colon[16,17] ident[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[0,18]
    declarations: Declaration[1,18] name="override-colors" name[1,16] value[17,18]
      value: Ident[17,18] value="T"
```

## prints {"mode":"beautify"}: code

```
 {
  override-colors: t;
}

```

## prints {"mode":"minify"}: code

```
{override-colors:t}
```

## prints {"mode":"copy"}: code

```
{override-colors:T
```

## tokenizes: tokens

```
comma[0,1] colon[1,2] ident[2,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] percentage[25,27|25,26]integer end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[10,27]
    prelude[0]: Comma[0,1] value=","
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,10] value="autofill"
    declarations: Declaration[11,27] name="margin-inline" name[11,24] value[25,27]
      value: Percentage[25,27] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
, :autofill {
  margin-inline: 0%;
}

```

## prints {"mode":"minify"}: code

```
,:autofill{margin-inline:0%}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
,:autofill{margin-inline:0%}
```

## prints {"mode":"copy"}: code

```
,:autofill{margin-inline:0%
```

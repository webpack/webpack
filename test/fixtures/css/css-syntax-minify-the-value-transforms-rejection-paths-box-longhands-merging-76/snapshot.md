## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,17] left-curly-bracket[17,18] ident[18,25] colon[25,26] ident[26,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[17,31]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,17] value="-ms-expand"
    declarations: Declaration[18,30] name="display" name[18,25] value[26,30]
      value: Ident[26,30] value="none"
```

## prints {"mode":"beautify"}: code

```
input::-ms-expand {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
input::-ms-expand{display:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]},"transforms":{"removeDeadRules":false}}: code

```
input::-ms-expand{display:none}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
input::-ms-expand{display:none}
```

## prints {"mode":"copy"}: code

```
input::-ms-expand{display:none}
```

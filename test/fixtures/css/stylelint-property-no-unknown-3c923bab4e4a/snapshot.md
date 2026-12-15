## tokenizes: tokens

```
colon[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,21] colon[21,22] whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[8,27]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,7] value="exprat"
    prelude[2]: Whitespace[7,8] value=" "
    declarations: Declaration[10,24] name="my-property" name[10,21] value[23,24]
      value: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
:exprat {
  my-property: 1;
}

```

## prints {"mode":"minify"}: code

```
:exprat{my-property:1}
```

## prints {"mode":"copy"}: code

```
:exprat { my-property: 1; }
```

## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,15] colon[15,16] whitespace[16,17] dimension[17,22|17,20|20,22]number whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="page" name[1,5] block[6,24]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,23] name="padding" name[8,15] value[17,22]
      value: Dimension[17,22] name="cm" value=0.5 name[20,22] value[17,20]
```

## prints {"mode":"beautify"}: code

```
@page {
  padding: 0.5cm;
}

```

## prints {"mode":"minify"}: code

```
@page{padding:.5cm}
```

## prints {"mode":"copy"}: code

```
@page { padding: 0.5cm }
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,13|9,11|11,13]number whitespace[13,14] number[14,15]integer whitespace[15,16] dimension[16,20|16,18|18,20]number whitespace[20,21] dimension[21,25|21,23|23,25]number semicolon[25,26] ident[26,38] colon[38,39] dimension[39,42|39,40|40,42]integer right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="margin" name[2,8] value[9,25]
      value[0]: Dimension[9,13] name="em" value=0.2 name[11,13] value[9,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=0 integer value[14,15]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,20] name="em" value=0.2 name[18,20] value[16,18]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Dimension[21,25] name="em" value=0.4 name[23,25] value[21,23]
    declarations[1]: Declaration[26,42] name="margin-right" name[26,38] value[39,42]
      value: Dimension[39,42] name="em" value=2 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0.2em 0 0.2em 0.4em;
  margin-right: 2em;
}

```

## prints {"mode":"minify"}: code

```
a{margin:.2em 2em.2em.4em}
```

## prints {"mode":"copy"}: code

```
a{margin:.2em 0 .2em .4em;margin-right:2em}
```

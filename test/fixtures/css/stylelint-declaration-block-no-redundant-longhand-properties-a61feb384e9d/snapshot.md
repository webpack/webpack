## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,36] colon[36,37] whitespace[37,38] dimension[38,42|38,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,54] colon[54,55] whitespace[55,56] dimension[56,60|56,58|58,60]integer semicolon[60,61] whitespace[61,62] ident[62,75] colon[75,76] whitespace[76,77] dimension[77,81|77,79|79,81]integer semicolon[81,82] whitespace[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: QualifiedRule[0,84] block[2,84]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="padding-left" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=10 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,42] name="margin-right" name[24,36] value[38,42]
      value: Dimension[38,42] name="px" value=10 integer name[40,42] value[38,40]
    declarations[2]: Declaration[44,60] name="margin-top" name[44,54] value[56,60]
      value: Dimension[56,60] name="px" value=20 integer name[58,60] value[56,58]
    declarations[3]: Declaration[62,81] name="margin-bottom" name[62,75] value[77,81]
      value: Dimension[77,81] name="px" value=30 integer name[79,81] value[77,79]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-left: 10px;
  margin-right: 10px;
  margin-top: 20px;
  margin-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-right:10px;margin-top:20px;margin-bottom:30px;padding-left:10px}
```

## prints {"mode":"copy"}: code

```
a { padding-left: 10px; margin-right: 10px; margin-top: 20px; margin-bottom: 30px; }
```

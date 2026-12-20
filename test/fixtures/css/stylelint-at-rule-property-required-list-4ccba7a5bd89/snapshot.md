## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,15] colon[15,16] whitespace[16,17] dimension[17,22|17,20|20,22]number semicolon[22,23] whitespace[23,24] ident[24,30] colon[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="page" name[1,5] block[6,38]
    prelude: Whitespace[5,6] value=" "
    declarations[0]: Declaration[8,22] name="padding" name[8,15] value[17,22]
      value: Dimension[17,22] name="cm" value=0.5 name[20,22] value[17,20]
    declarations[1]: Declaration[24,35] name="margin" name[24,30] value[32,35]
      value: Dimension[32,35] name="cm" value=1 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
@page {
  padding: 0.5cm;
  margin: 1cm;
}

```

## prints {"mode":"minify"}: code

```
@page{padding:.5cm;margin:1cm}
```

## prints {"mode":"copy"}: code

```
@page { padding: 0.5cm; margin: 1cm; }
```

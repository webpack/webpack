## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] number[24,25]integer semicolon[25,26] ident[26,39] colon[39,40] dimension[40,43|40,41|41,43]integer whitespace[43,44] ident[44,49] whitespace[49,50] ident[50,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="border-radius" name[2,15] value[16,25]
      value[0]: Dimension[16,19] name="px" value=4 integer name[17,19] value[16,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,23] name="px" value=4 integer name[21,23] value[20,21]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Number[24,25] value=0 integer value[24,25]
    declarations[1]: Declaration[26,53] name="border-bottom" name[26,39] value[40,53]
      value[0]: Dimension[40,43] name="px" value=1 integer name[41,43] value[40,41]
      value[1]: Whitespace[43,44] value=" "
      value[2]: Ident[44,49] value="solid"
      value[3]: Whitespace[49,50] value=" "
      value[4]: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 4px 4px 0;
  border-bottom: 1px solid red;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:4px 4px 0;border-bottom:1px solid red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{border-radius:4px 4px 0;border-bottom:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{border-radius:4px 4px 0;border-bottom:1px solid red}
```

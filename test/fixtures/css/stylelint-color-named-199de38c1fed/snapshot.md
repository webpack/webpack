## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer delim[14,15] dimension[15,19|15,17|17,19]integer whitespace[19,20] ident[20,25] comma[25,26] whitespace[26,27] ident[27,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="font" name[4,8] value[10,37]
      value[0]: Dimension[10,14] name="px" value=10 integer name[12,14] value[10,12]
      value[1]: Delim[14,15] value="/"
      value[2]: Dimension[15,19] name="px" value=14 integer name[17,19] value[15,17]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Ident[20,25] value="Brown"
      value[5]: Comma[25,26] value=","
      value[6]: Whitespace[26,27] value=" "
      value[7]: Ident[27,37] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    10px/14px Brown,
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:10px/14px Brown,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font: 10px/14px Brown, sans-serif; }
```

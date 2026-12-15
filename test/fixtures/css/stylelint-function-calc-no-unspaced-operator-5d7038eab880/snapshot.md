## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer whitespace[17,18] function[18,23|18,22] function[23,28|23,27] dimension[28,31|28,29|29,31]integer delim[31,32] whitespace[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] delim[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="padding" name[4,11] value[13,44]
      value[0]: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,44] name="calc" name[18,22]
        value[0]: Function[23,37] name="calc" name[23,27]
          value[0]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
          value[1]: Delim[31,32] value="*"
          value[2]: Whitespace[32,33] value=" "
          value[3]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
        value[1]: Whitespace[37,38] value=" "
        value[2]: Delim[38,39] value="+"
        value[3]: Whitespace[39,40] value=" "
        value[4]: Dimension[40,43] name="px" value=3 integer name[41,43] value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px calc(calc(1px * 2px) + 3px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px calc((1px*2px) + 3px)}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px calc(calc(1px* 2px) + 3px); }
```

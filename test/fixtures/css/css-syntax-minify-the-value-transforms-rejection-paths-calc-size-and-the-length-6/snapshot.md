## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] function[18,28|18,27] ident[28,32] comma[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] delim[37,38] whitespace[38,39] dimension[39,42|39,40|40,42]integer right-parenthesis[42,43] comma[43,44] dimension[44,47|44,45|45,47]integer whitespace[47,48] delim[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="width" name[2,7] value[8,54]
      value: Function[8,54] name="calc-size" name[8,17]
        value[0]: Function[18,43] name="calc-size" name[18,27]
          value[0]: Ident[28,32] value="auto"
          value[1]: Comma[32,33] value=","
          value[2]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Delim[37,38] value="+"
          value[5]: Whitespace[38,39] value=" "
          value[6]: Dimension[39,42] name="px" value=2 integer name[40,42] value[39,40]
        value[1]: Comma[43,44] value=","
        value[2]: Dimension[44,47] name="px" value=3 integer name[45,47] value[44,45]
        value[3]: Whitespace[47,48] value=" "
        value[4]: Delim[48,49] value="+"
        value[5]: Whitespace[49,50] value=" "
        value[6]: Dimension[50,53] name="px" value=4 integer name[51,53] value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(calc-size(auto,1px + 2px),3px + 4px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(calc-size(auto,3px),7px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc-size(calc-size(auto,1px + 2px),3px + 4px)}
```

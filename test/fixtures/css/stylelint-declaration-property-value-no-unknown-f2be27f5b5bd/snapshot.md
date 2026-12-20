## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] dimension[20,24|20,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] function[28,32|28,31] dimension[32,35|32,33|33,35]integer comma[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer right-parenthesis[40,41] right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="width" name[4,9] value[11,42]
      value: Function[11,42] name="calc" name[11,15]
        value[0]: Function[16,25] name="abs" name[16,19]
          value: Dimension[20,24] name="px" value=10 integer name[22,24] value[20,22]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="+"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Function[28,41] name="max" name[28,31]
          value[0]: Dimension[32,35] name="px" value=5 integer name[33,35] value[32,33]
          value[1]: Comma[35,36] value=","
          value[2]: Whitespace[36,37] value=" "
          value[3]: Dimension[37,40] name="px" value=2 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(abs(10px) + max(5px, 2px));
}

```

## prints {"mode":"minify"}: code

```
a{width:15px}
```

## prints {"mode":"copy"}: code

```
a { width: calc(abs(10px) + max(5px, 2px)); }
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] function[12,17|12,16] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] comma[32,33] dimension[33,37|33,35|35,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="width" name[2,7] value[8,38]
      value: Function[8,38] name="min" name[8,11]
        value[0]: Function[12,32] name="calc" name[12,16]
          value[0]: Function[17,25] name="var" name[17,20]
            value: Ident[21,24] value="--a"
          value[1]: Whitespace[25,26] value=" "
          value[2]: Delim[26,27] value="+"
          value[3]: Whitespace[27,28] value=" "
          value[4]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
        value[1]: Comma[32,33] value=","
        value[2]: Dimension[33,37] name="px" value=10 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  width: min(calc(var(--a) + 1px), 10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:min((var(--a) + 1px),10px)}
```

## prints {"mode":"copy"}: code

```
a{width:min(calc(var(--a) + 1px),10px)}
```

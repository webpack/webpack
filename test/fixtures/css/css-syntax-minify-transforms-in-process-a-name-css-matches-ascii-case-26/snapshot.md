## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="width" name[2,7] value[8,28]
      value: Function[8,28] name="CALC" name[8,12]
        value[0]: Dimension[13,16] name="PX" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Function[19,27] name="var" name[19,22]
          value: Ident[23,26] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  width: CALC(1PX + var(--x));
}

```

## prints {"mode":"minify"}: code

```
a{width:CALC(1PX + var(--x))}
```

## prints {"mode":"copy"}: code

```
a{width:CALC(1PX + var(--x))}
```

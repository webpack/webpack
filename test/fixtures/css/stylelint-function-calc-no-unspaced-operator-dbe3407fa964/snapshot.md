## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] dimension[21,25|21,22|22,25]integer comma[25,26] whitespace[26,27] dimension[27,32|27,30|30,32]number comma[32,33] whitespace[33,34] dimension[34,38|34,35|35,38]integer dimension[38,43|38,40|40,43]integer right-parenthesis[43,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="font-size" name[4,13] value[15,44]
      value: Function[15,44] name="clamp" name[15,20]
        value[0]: Dimension[21,25] name="rem" value=1 integer name[22,25] value[21,22]
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Dimension[27,32] name="vw" value=2.5 name[30,32] value[27,30]
        value[4]: Comma[32,33] value=","
        value[5]: Whitespace[33,34] value=" "
        value[6]: Dimension[34,38] name="rem" value=1 integer name[35,38] value[34,35]
        value[7]: Dimension[38,43] name="rem" value=1 integer name[40,43] value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: clamp(1rem, 2.5vw, 1rem +1rem);
}

```

## prints {"mode":"minify"}: code

```
a{font-size:clamp(1rem,2.5vw,1rem 1rem)}
```

## prints {"mode":"copy"}: code

```
a { font-size: clamp(1rem, 2.5vw, 1rem+1rem); }
```

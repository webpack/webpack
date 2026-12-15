## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] dimension[10,13|10,11|11,13]integer comma[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer comma[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="p" name[2,3] value[4,24]
      value: Function[4,24] name="clamp" name[4,9]
        value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
        value[1]: Comma[13,14] value=","
        value[2]: Whitespace[14,15] value=" "
        value[3]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
        value[4]: Comma[18,19] value=","
        value[5]: Whitespace[19,20] value=" "
        value[6]: Dimension[20,23] name="px" value=3 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  p: clamp(1px, 2px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{p:2px}
```

## prints {"mode":"copy"}: code

```
a{p:clamp(1px, 2px, 3px)}
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,15|9,14] dimension[15,18|15,16|16,18]integer whitespace[18,19] dimension[19,23|19,21|21,23]integer comma[23,24] whitespace[24,25] dimension[25,32|25,26|26,32]integer comma[32,33] whitespace[33,34] ident[34,38] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="top" name[4,7] value[9,39]
      value: Function[9,39] name="clamp" name[9,14]
        value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Dimension[19,23] name="px" value=2 integer name[21,23] value[19,21]
        value[3]: Comma[23,24] value=","
        value[4]: Whitespace[24,25] value=" "
        value[5]: Dimension[25,32] name="px-4px" value=3 integer name[26,32] value[25,26]
        value[6]: Comma[32,33] value=","
        value[7]: Whitespace[33,34] value=" "
        value[8]: Ident[34,38] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  top: clamp(1px +2px, 3px-4px, none);
}

```

## prints {"mode":"minify"}: code

```
a{top:clamp(1px 2px,3px-4px,none)}
```

## prints {"mode":"copy"}: code

```
a { top: clamp(1px +2px, 3px-4px, none); }
```

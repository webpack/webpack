## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] whitespace[9,10] function[10,21|10,20] ident[21,26] delim[26,27] hash[27,31|28,31] comma[31,32] ident[32,36] delim[36,37] number[37,38]integer comma[38,39] ident[39,43] delim[43,44] number[44,46]integer right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="filter" name[2,8] value[10,47]
      value: Function[10,47] name="dropshadow" name[10,20]
        value[0]: Ident[21,26] value="color"
        value[1]: Delim[26,27] value="="
        value[2]: Hash[27,31] value="000" name[28,31]
        value[3]: Comma[31,32] value=","
        value[4]: Ident[32,36] value="offx"
        value[5]: Delim[36,37] value="="
        value[6]: Number[37,38] value=0 integer value[37,38]
        value[7]: Comma[38,39] value=","
        value[8]: Ident[39,43] value="offy"
        value[9]: Delim[43,44] value="="
        value[10]: Number[44,46] value=-1 integer value[44,46]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: dropshadow(color=#000, offx=0, offy=-1);
}

```

## prints {"mode":"minify"}: code

```
a{filter:dropshadow(color=#000,offx=0,offy=-1)}
```

## prints {"mode":"copy"}: code

```
a{filter: dropshadow(color=#000,offx=0,offy=-1)}
```

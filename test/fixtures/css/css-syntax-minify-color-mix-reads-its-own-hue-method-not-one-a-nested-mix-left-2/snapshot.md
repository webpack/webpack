## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,31] whitespace[31,32] ident[32,35] comma[35,36] hash[36,43|37,43] whitespace[43,44] percentage[44,47|44,46]integer comma[47,48] hash[48,55|49,55] right-parenthesis[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,56] name="color" name[2,7] value[8,56]
      value: Function[8,56] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,31] value="longer"
        value[5]: Whitespace[31,32] value=" "
        value[6]: Ident[32,35] value="hue"
        value[7]: Comma[35,36] value=","
        value[8]: Hash[36,43] value="4d8052" name[37,43]
        value[9]: Whitespace[43,44] value=" "
        value[10]: Percentage[44,47] value=30 integer value[44,46]
        value[11]: Comma[47,48] value=","
        value[12]: Hash[48,55] value="804d4d" name[49,55]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl longer hue, #4d8052 30%, #804d4d);
}

```

## prints {"mode":"minify"}: code

```
a{color:#774d80}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl longer hue,#4d8052 30%,#804d4d)}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,35] whitespace[35,36] ident[36,39] comma[39,40] hash[40,47|41,47] whitespace[47,48] percentage[48,51|48,50]integer comma[51,52] hash[52,59|53,59] right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="color" name[2,7] value[8,60]
      value: Function[8,60] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,35] value="decreasing"
        value[5]: Whitespace[35,36] value=" "
        value[6]: Ident[36,39] value="hue"
        value[7]: Comma[39,40] value=","
        value[8]: Hash[40,47] value="804d4d" name[41,47]
        value[9]: Whitespace[47,48] value=" "
        value[10]: Percentage[48,51] value=30 integer value[48,50]
        value[11]: Comma[51,52] value=","
        value[12]: Hash[52,59] value="4d8080" name[53,59]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl decreasing hue, #804d4d 30%, #4d8080);
}

```

## prints {"mode":"minify"}: code

```
a{color:#4d5280}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl decreasing hue,#804d4d 30%,#4d8080)}
```

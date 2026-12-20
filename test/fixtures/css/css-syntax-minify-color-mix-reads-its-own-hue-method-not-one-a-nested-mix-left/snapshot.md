## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,31] whitespace[31,32] ident[32,35] comma[35,36] function[36,46|36,45] ident[46,48] whitespace[48,49] ident[49,52] whitespace[52,53] ident[53,60] whitespace[60,61] ident[61,64] comma[64,65] hash[65,72|66,72] whitespace[72,73] percentage[73,76|73,75]integer comma[76,77] hash[77,84|78,84] right-parenthesis[84,85] whitespace[85,86] percentage[86,89|86,88]integer comma[89,90] hash[90,97|91,97] right-parenthesis[97,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[0,99] block[1,99]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,98] name="color" name[2,7] value[8,98]
      value: Function[8,98] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,31] value="longer"
        value[5]: Whitespace[31,32] value=" "
        value[6]: Ident[32,35] value="hue"
        value[7]: Comma[35,36] value=","
        value[8]: Function[36,85] name="color-mix" name[36,45]
          value[0]: Ident[46,48] value="in"
          value[1]: Whitespace[48,49] value=" "
          value[2]: Ident[49,52] value="hsl"
          value[3]: Whitespace[52,53] value=" "
          value[4]: Ident[53,60] value="shorter"
          value[5]: Whitespace[60,61] value=" "
          value[6]: Ident[61,64] value="hue"
          value[7]: Comma[64,65] value=","
          value[8]: Hash[65,72] value="804d4d" name[66,72]
          value[9]: Whitespace[72,73] value=" "
          value[10]: Percentage[73,76] value=30 integer value[73,75]
          value[11]: Comma[76,77] value=","
          value[12]: Hash[77,84] value="4d8080" name[78,84]
        value[9]: Whitespace[85,86] value=" "
        value[10]: Percentage[86,89] value=30 integer value[86,88]
        value[11]: Comma[89,90] value=","
        value[12]: Hash[90,97] value="804d4d" name[91,97]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(
    in hsl longer hue,
    color-mix(in hsl shorter hue, #804d4d 30%, #4d8080) 30%,
    #804d4d
  );
}

```

## prints {"mode":"minify"}: code

```
a{color:#774d80}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl longer hue,color-mix(in hsl shorter hue,#804d4d 30%,#4d8080) 30%,#804d4d)}
```

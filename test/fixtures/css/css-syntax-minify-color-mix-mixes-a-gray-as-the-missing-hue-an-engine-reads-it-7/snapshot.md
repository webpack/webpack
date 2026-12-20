## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] hash[27,31|28,31]# whitespace[31,32] percentage[32,35|32,34]integer comma[35,36] function[36,42|36,41] number[42,44]number whitespace[44,45] number[45,48]number whitespace[48,49] number[49,52]integer right-parenthesis[52,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="color" name[2,7] value[8,54]
      value: Function[8,54] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Hash[27,31] value="ff0" id name[28,31]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Percentage[32,35] value=12 integer value[32,34]
        value[7]: Comma[35,36] value=","
        value[8]: Function[36,53] name="oklch" name[36,41]
          value[0]: Number[42,44] value=0.4 value[42,44]
          value[1]: Whitespace[44,45] value=" "
          value[2]: Number[45,48] value=0.01 value[45,48]
          value[3]: Whitespace[48,49] value=" "
          value[4]: Number[49,52] value=200 integer value[49,52]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, #ff0 12%, oklch(0.4 0.01 200));
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,#ff0 12%,oklch(.4 .01 200))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,#ff0 12%,oklch(.4 .01 200))}
```

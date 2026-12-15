## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,31] comma[31,32] whitespace[32,33] hash[33,40|34,40] comma[40,41] whitespace[41,42] hash[42,49|43,49] whitespace[49,50] percentage[50,53|50,52]integer right-parenthesis[53,54] right-curly-bracket[54,55] end=55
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
        value[2]: Ident[21,31] value="display-p3"
        value[3]: Comma[31,32] value=","
        value[4]: Whitespace[32,33] value=" "
        value[5]: Hash[33,40] value="112233" name[34,40]
        value[6]: Comma[40,41] value=","
        value[7]: Whitespace[41,42] value=" "
        value[8]: Hash[42,49] value="445566" name[43,49]
        value[9]: Whitespace[49,50] value=" "
        value[10]: Percentage[50,53] value=25 integer value[50,52]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in display-p3, #112233, #445566 25%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#1e2f40}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in display-p3, #112233, #445566 25%)}
```

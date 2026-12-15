## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,23] colon[23,24] whitespace[24,25] hash[25,29|26,29]# semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] function[44,48|44,47] ident[48,59] comma[59,60] whitespace[60,61] function[61,65|61,64] ident[65,80] right-parenthesis[80,81] right-parenthesis[81,82] semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: QualifiedRule[0,32] block[6,32]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,29] name="--foo-sub-color" name[8,23] value[25,29]
      value: Hash[25,29] value="f00" id name[26,29]
  rules[1]: QualifiedRule[33,85] block[35,85]
    prelude[0]: Ident[33,34] value="a"
    prelude[1]: Whitespace[34,35] value=" "
    declarations: Declaration[37,82] name="color" name[37,42] value[44,82]
      value: Function[44,82] name="var" name[44,47]
        value[0]: Ident[48,59] value="--foo-color"
        value[1]: Comma[59,60] value=","
        value[2]: Whitespace[60,61] value=" "
        value[3]: Function[61,81] name="var" name[61,64]
          value: Ident[65,80] value="--boo-sub-color"
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo-sub-color: #f00;
}
a {
  color: var(--foo-color, var(--boo-sub-color));
}

```

## prints {"mode":"minify"}: code

```
:root{--foo-sub-color:#f00}a{color:var(--foo-color,var(--boo-sub-color))}
```

## prints {"mode":"copy"}: code

```
:root { --foo-sub-color: #f00; } a { color: var(--foo-color, var(--boo-sub-color)); }
```

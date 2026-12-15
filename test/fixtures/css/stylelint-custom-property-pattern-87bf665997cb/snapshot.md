## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,19] colon[19,20] whitespace[20,21] hash[21,25|22,25]# semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] whitespace[28,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,38] colon[38,39] whitespace[39,40] function[40,44|40,43] ident[44,55] right-parenthesis[55,56] comma[56,57] whitespace[57,58] function[58,62|58,61] ident[62,77] right-parenthesis[77,78] right-parenthesis[78,79] semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: QualifiedRule[0,28] block[6,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,25] name="--foo-color" name[8,19] value[21,25]
      value: Hash[21,25] value="f00" id name[22,25]
  rules[1]: QualifiedRule[29,82] block[31,82]
    prelude[0]: Ident[29,30] value="a"
    prelude[1]: Whitespace[30,31] value=" "
    declarations: Declaration[33,79] name="color" name[33,38] value[40,79]
      value[0]: Function[40,56] name="var" name[40,43]
        value: Ident[44,55] value="--boo-color"
      value[1]: Comma[56,57] value=","
      value[2]: Whitespace[57,58] value=" "
      value[3]: Function[58,78] name="var" name[58,61]
        value: Ident[62,77] value="--boo-sub-color"
      value[4]: RightParenthesis[78,79] value=")"
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo-color: #f00;
}
a {
  color:
    var(--boo-color),
    var(--boo-sub-color));
}

```

## prints {"mode":"minify"}: code

```
:root{--foo-color:#f00}a{color:var(--boo-color),var(--boo-sub-color))}
```

## prints {"mode":"copy"}: code

```
:root { --foo-color: #f00; } a { color: var(--boo-color), var(--boo-sub-color)); }
```

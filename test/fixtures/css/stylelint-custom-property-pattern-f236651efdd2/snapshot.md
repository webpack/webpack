## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,19] colon[19,20] whitespace[20,21] hash[21,25|22,25]# semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] whitespace[28,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,38] colon[38,39] whitespace[39,40] function[40,44|40,43] ident[44,55] right-parenthesis[55,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,28] block[6,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,25] name="--foo-color" name[8,19] value[21,25]
      value: Hash[21,25] value="f00" id name[22,25]
  rules[1]: QualifiedRule[29,59] block[31,59]
    prelude[0]: Ident[29,30] value="a"
    prelude[1]: Whitespace[30,31] value=" "
    declarations: Declaration[33,56] name="color" name[33,38] value[40,56]
      value: Function[40,56] name="var" name[40,43]
        value: Ident[44,55] value="--boo-color"
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo-color: #f00;
}
a {
  color: var(--boo-color);
}

```

## prints {"mode":"minify"}: code

```
:root{--foo-color:#f00}a{color:var(--boo-color)}
```

## prints {"mode":"copy"}: code

```
:root { --foo-color: #f00; } a { color: var(--boo-color); }
```

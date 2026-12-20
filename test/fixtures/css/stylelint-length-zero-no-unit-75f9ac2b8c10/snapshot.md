## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] function[10,14|10,13] ident[14,19] comma[19,20] whitespace[20,21] ident[21,27] whitespace[27,28] ident[28,34] whitespace[34,35] number[35,38]integer whitespace[38,39] dimension[39,43|39,41|41,43]integer delim[43,44] dimension[44,47|44,45|45,47]integer whitespace[47,48] ident[48,55] right-parenthesis[55,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,56] name="font" name[4,8] value[10,56]
      value: Function[10,56] name="var" name[10,13]
        value[0]: Ident[14,19] value="--foo"
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Ident[21,27] value="normal"
        value[4]: Whitespace[27,28] value=" "
        value[5]: Ident[28,34] value="normal"
        value[6]: Whitespace[34,35] value=" "
        value[7]: Number[35,38] value=400 integer value[35,38]
        value[8]: Whitespace[38,39] value=" "
        value[9]: Dimension[39,43] name="px" value=16 integer name[41,43] value[39,41]
        value[10]: Delim[43,44] value="/"
        value[11]: Dimension[44,47] name="px" value=0 integer name[45,47] value[44,45]
        value[12]: Whitespace[47,48] value=" "
        value[13]: Ident[48,55] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: var(--foo, normal normal 400 16px/0px cursive);
}

```

## prints {"mode":"minify"}: code

```
a{font:var(--foo,normal normal 400 16px/0px cursive)}
```

## prints {"mode":"copy"}: code

```
a { font: var(--foo, normal normal 400 16px/0px cursive); }
```

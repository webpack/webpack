## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] ident[7,8] whitespace[8,9] colon[9,10] function[10,13|10,12] ident[13,14] comma[14,15] whitespace[15,16] ident[16,17] right-parenthesis[17,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] colon[36,37] function[37,43|37,42] ident[43,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,48] ident[48,53] colon[53,54] whitespace[54,55] ident[55,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,35] block[20,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="where" name[1,6]
      value[0]: Ident[7,8] value="a"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Colon[9,10] value=":"
      value[3]: Function[10,18] name="is" name[10,12]
        value[0]: Ident[13,14] value="b"
        value[1]: Comma[14,15] value=","
        value[2]: Whitespace[15,16] value=" "
        value[3]: Ident[16,17] value="i"
    prelude[2]: Whitespace[19,20] value=" "
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
  rules[1]: QualifiedRule[36,61] block[46,61]
    prelude[0]: Colon[36,37] value=":"
    prelude[1]: Function[37,45] name="where" name[37,42]
      value: Ident[43,44] value="a"
    prelude[2]: Whitespace[45,46] value=" "
    declarations: Declaration[48,58] name="color" name[48,53] value[55,58]
      value: Ident[55,58] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(a :is(b, i)) {
  color: red;
}
:where(a) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:where(a :is(b,i)){color:red}:where(a){color:red}
```

## prints {"mode":"copy"}: code

```
:where(a :is(b, i)) { color: red; } :where(a) { color: red; }
```

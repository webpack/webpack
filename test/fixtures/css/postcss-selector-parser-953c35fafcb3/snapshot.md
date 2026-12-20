## tokenizes: tokens

```
ident[0,7] colon[7,8] function[8,12|8,11] whitespace[12,13] colon[13,14] function[14,18|14,17] ident[18,20] comma[20,21] whitespace[21,22] ident[22,24] whitespace[24,25] right-parenthesis[25,26] whitespace[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[28,39]
    prelude[0]: Ident[0,7] value="section"
    prelude[1]: Colon[7,8] value=":"
    prelude[2]: Function[8,28] name="not" name[8,11]
      value[0]: Whitespace[12,13] value=" "
      value[1]: Colon[13,14] value=":"
      value[2]: Function[14,26] name="has" name[14,17]
        value[0]: Ident[18,20] value="h1"
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Ident[22,24] value="h2"
        value[4]: Whitespace[24,25] value=" "
      value[3]: Whitespace[26,27] value=" "
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
section:not(:has(h1, h2)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
section:not(:has(h1,h2)){color:red}
```

## prints {"mode":"copy"}: code

```
section:not( :has(h1, h2 ) ){color:red}
```

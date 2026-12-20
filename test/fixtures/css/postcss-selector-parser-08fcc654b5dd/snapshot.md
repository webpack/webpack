## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] whitespace[6,7] ident[7,9] comma[9,10] whitespace[10,11] ident[11,13] comma[13,14] whitespace[14,15] ident[15,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="is" name[1,3]
      value[0]: Ident[4,5] value="p"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,9] value="li"
      value[4]: Comma[9,10] value=","
      value[5]: Whitespace[10,11] value=" "
      value[6]: Ident[11,13] value="dt"
      value[7]: Comma[13,14] value=","
      value[8]: Whitespace[14,15] value=" "
      value[9]: Ident[15,17] value="dd"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(p, li, dt, dd) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(p,li,dt,dd){color:red}
```

## prints {"mode":"copy"}: code

```
:is(p, li, dt, dd){color:red}
```

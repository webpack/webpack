## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] ident[9,10] comma[10,11] whitespace[11,12] ident[12,14] comma[14,15] whitespace[15,16] ident[16,18] comma[18,19] whitespace[19,20] ident[20,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="current" name[1,8]
      value[0]: Ident[9,10] value="p"
      value[1]: Comma[10,11] value=","
      value[2]: Whitespace[11,12] value=" "
      value[3]: Ident[12,14] value="li"
      value[4]: Comma[14,15] value=","
      value[5]: Whitespace[15,16] value=" "
      value[6]: Ident[16,18] value="dt"
      value[7]: Comma[18,19] value=","
      value[8]: Whitespace[19,20] value=" "
      value[9]: Ident[20,22] value="dd"
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:current(p, li, dt, dd) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:current(p,li,dt,dd){color:red}
```

## prints {"mode":"copy"}: code

```
:current(p, li, dt, dd){color:red}
```

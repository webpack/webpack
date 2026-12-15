## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,6] comma[6,7] whitespace[7,8] ident[8,9] comma[9,10] whitespace[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="not" name[1,4]
      value[0]: Ident[5,6] value="a"
      value[1]: Comma[6,7] value=","
      value[2]: Whitespace[7,8] value=" "
      value[3]: Ident[8,9] value="b"
      value[4]: Comma[9,10] value=","
      value[5]: Whitespace[10,11] value=" "
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(a, b,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(a,b,){color:red}
```

## prints {"mode":"copy"}: code

```
:not(a, b, ){color:red}
```

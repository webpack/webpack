## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] ident[6,8] whitespace[8,9] ident[9,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="lang" name[1,5]
      value[0]: Ident[6,8] value="en"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,11] value="en"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:lang(en en) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:lang(en en){color:red}
```

## prints {"mode":"copy"}: code

```
:lang(en en){color:red}
```

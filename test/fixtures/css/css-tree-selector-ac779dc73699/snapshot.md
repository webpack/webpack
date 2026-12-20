## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] string[6,10|7,9] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,11] name="lang" name[1,5]
      value: String[6,10] value="en" value[7,9]
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
:lang("en") {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:lang("en"){color:red}
```

## prints {"mode":"copy"}: code

```
:lang('en'){color:red}
```

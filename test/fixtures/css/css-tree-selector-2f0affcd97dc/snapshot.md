## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] whitespace[6,7] string[7,11|8,10] comma[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] comma[19,20] whitespace[20,22] string[22,26|23,25] whitespace[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[28,39]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,28] name="lang" name[1,5]
      value[0]: Whitespace[6,7] value=" "
      value[1]: String[7,11] value="en" value[8,10]
      value[2]: Comma[11,12] value=","
      value[3]: Whitespace[12,13] value=" "
      value[4]: Ident[13,18] value="de-DE"
      value[5]: Whitespace[18,19] value=" "
      value[6]: Comma[19,20] value=","
      value[7]: Whitespace[20,22] value="  "
      value[8]: String[22,26] value="es" value[23,25]
      value[9]: Whitespace[26,27] value=" "
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
:lang("en", de-DE , "es") {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:lang("en",de-DE,"es"){color:red}
```

## prints {"mode":"copy"}: code

```
:lang( 'en', de-DE ,  "es" ){color:red}
```

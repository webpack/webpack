## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,35|18,34] comma[35,36] whitespace[36,37] string[37,52|38,51] comma[52,53] whitespace[53,54] ident[54,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="fOnT-fAmIlY" name[4,15] value[17,64]
      value[0]: String[17,35] value="  Lucida Grande " value[18,34]
      value[1]: Comma[35,36] value=","
      value[2]: Whitespace[36,37] value=" "
      value[3]: String[37,52] value="Lucida Grande" value[38,51]
      value[4]: Comma[52,53] value=","
      value[5]: Whitespace[53,54] value=" "
      value[6]: Ident[54,64] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "  Lucida Grande ", "Lucida Grande", sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"  Lucida Grande ",Lucida Grande,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { fOnT-fAmIlY: '  Lucida Grande ', "Lucida Grande", sans-serif; }
```

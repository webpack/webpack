## tokenizes: tokens

```
delim[0,1] ident[1,223] left-curly-bracket[223,224] ident[224,229] colon[229,230] ident[230,233] right-curly-bracket[233,234] end=234
```

## parses: tree

```
Stylesheet[0,234]
  rules: QualifiedRule[0,234] block[223,234]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,223] value="++++++++++[>+++++++>++++++++++>+++>+<<<<-]>++.>+.+++++++..+++.>++.<<+++++++++++++++.>.+++.------.--------.>+.>."
    declarations: Declaration[224,233] name="color" name[224,229] value[230,233]
      value: Ident[230,233] value="red"
```

## prints {"mode":"minify"}: code

```
.\+\+\+\+\+\+\+\+\+\+\[\>\+\+\+\+\+\+\+\>\+\+\+\+\+\+\+\+\+\+\>\+\+\+\>\+\<\<\<\<\-\]\>\+\+\.\>\+\.\+\+\+\+\+\+\+\.\.\+\+\+\.\>\+\+\.\<\<\+\+\+\+\+\+\+\+\+\+\+\+\+\+\+\.\>\.\+\+\+\.\-\-\-\-\-\-\.\-\-\-\-\-\-\-\-\.\>\+\.\>\.{color:red}
```

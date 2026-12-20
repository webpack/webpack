## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] hash[18,25|19,25]# whitespace[25,26] ident[26,37] whitespace[37,38] ident[38,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="border-color" name[4,16] value[18,49]
      value[0]: Hash[18,25] value="FFFFFF" id name[19,25]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,37] value="transparent"
      value[3]: Whitespace[37,38] value=" "
      value[4]: Ident[38,49] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: #ffffff transparent transparent;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:#fff#0000#0000}
```

## prints {"mode":"copy"}: code

```
a { border-color: #FFFFFF transparent transparent; }
```

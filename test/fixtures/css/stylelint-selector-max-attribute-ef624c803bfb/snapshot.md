## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,18] delim[18,19] string[19,28|20,27] right-square-bracket[28,29] comma[29,30] whitespace[30,32] left-square-bracket[32,33] ident[33,37] delim[37,38] string[38,48|39,47] right-square-bracket[48,49] left-square-bracket[49,50] ident[50,54] delim[54,55] string[55,65|56,64] right-square-bracket[65,66] whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[67,69]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: SimpleBlock[13,29] value="["
      value[0]: Ident[14,18] value="name"
      value[1]: Delim[18,19] value="="
      value[2]: String[19,28] value="message" value[20,27]
    prelude[2]: Comma[29,30] value=","
    prelude[3]: Whitespace[30,32] value=" \n"
    prelude[4]: SimpleBlock[32,49] value="["
      value[0]: Ident[33,37] value="type"
      value[1]: Delim[37,38] value="="
      value[2]: String[38,48] value="password" value[39,47]
    prelude[5]: SimpleBlock[49,66] value="["
      value[0]: Ident[50,54] value="name"
      value[1]: Delim[54,55] value="="
      value[2]: String[55,65] value="password" value[56,64]
    prelude[6]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][name="message"],
[type="password"][name="password"] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][name="message"], 
[type="password"][name="password"] {}
```

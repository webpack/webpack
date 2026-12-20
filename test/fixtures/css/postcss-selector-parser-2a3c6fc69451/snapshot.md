## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,13|7,12] right-square-bracket[13,14] whitespace[14,15] delim[15,16] whitespace[16,17] ident[17,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: SimpleBlock[0,14] value="["
      value[0]: Ident[1,5] value="name"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,13] value="james" value[7,12]
    prelude[1]: Whitespace[14,15] value=" "
    prelude[2]: Delim[15,16] value=">"
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,19] value="h1"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[name="james"] > h1 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[name=james]>h1{color:red}
```

## prints {"mode":"copy"}: code

```
[name="james"] > h1{color:red}
```

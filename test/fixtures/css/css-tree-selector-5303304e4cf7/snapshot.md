## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] right-square-bracket[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules[0]: QualifiedRule[0,6] block[4,6]
    prelude[0]: SimpleBlock[0,3] value="["
      value: Delim[1,2] value="*"
    prelude[1]: Whitespace[3,4] value=" "
  rules[1]: QualifiedRule[6,17] block[6,17]
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
[*] {
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
{color:red}
```

## prints {"mode":"copy"}: code

```
[*] {}{color:red}
```

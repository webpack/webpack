## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] delim[3,4] ident[4,5] right-square-bracket[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,9] block[7,9]
    prelude[0]: SimpleBlock[0,6] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Delim[2,3] value="|"
      value[2]: Delim[3,4] value="="
      value[3]: Ident[4,5] value="b"
    prelude[1]: Whitespace[6,7] value=" "
  rules[1]: QualifiedRule[9,20] block[9,20]
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|=b] {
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
[*|=b] {}{color:red}
```

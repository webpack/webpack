## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] ident[3,4] right-square-bracket[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: QualifiedRule[0,8] block[6,8]
    prelude[0]: SimpleBlock[0,5] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Delim[2,3] value="="
      value[2]: Ident[3,4] value="b"
    prelude[1]: Whitespace[5,6] value=" "
  rules[1]: QualifiedRule[8,19] block[8,19]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
[*=b] {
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
[*=b] {}{color:red}
```

## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,11] block[9,11]
    prelude[0]: SimpleBlock[0,8] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="|"
      value[2]: Whitespace[3,4] value=" "
      value[3]: Delim[4,5] value="="
      value[4]: Whitespace[5,6] value=" "
      value[5]: Ident[6,7] value="b"
    prelude[1]: Whitespace[8,9] value=" "
  rules[1]: QualifiedRule[11,22] block[11,22]
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[a| = b] {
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
[a| = b] {}{color:red}
```

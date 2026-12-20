## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] delim[3,4] delim[4,5] ident[5,6] right-square-bracket[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules[0]: QualifiedRule[0,10] block[8,10]
    prelude[0]: SimpleBlock[0,7] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="|"
      value[2]: Delim[3,4] value="~"
      value[3]: Delim[4,5] value="="
      value[4]: Ident[5,6] value="b"
    prelude[1]: Whitespace[7,8] value=" "
  rules[1]: QualifiedRule[10,21] block[10,21]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[a|~=b] {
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
[a|~=b] {}{color:red}
```

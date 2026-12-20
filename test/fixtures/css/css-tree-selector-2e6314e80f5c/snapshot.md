## tokenizes: tokens

```
delim[0,1] delim[1,2] whitespace[2,3] left-curly-bracket[3,4] right-curly-bracket[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules[0]: QualifiedRule[0,5] block[3,5]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="|"
    prelude[2]: Whitespace[2,3] value=" "
  rules[1]: QualifiedRule[5,16] block[5,16]
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
*| {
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
*| {}{color:red}
```

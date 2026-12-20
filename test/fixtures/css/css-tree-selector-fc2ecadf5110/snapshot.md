## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,3] colon[3,4] ident[4,9] delim[9,10] ident[10,11] right-square-bracket[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,14] block[12,14]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Ident[1,3] value="ng"
      value[1]: Colon[3,4] value=":"
      value[2]: Ident[4,9] value="cloak"
      value[3]: Delim[9,10] value="="
      value[4]: Ident[10,11] value="x"
  rules[1]: QualifiedRule[14,25] block[14,25]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[ng:cloak=x] {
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
[ng:cloak=x]{}{color:red}
```

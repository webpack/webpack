## tokenizes: tokens

```
left-square-bracket[0,1] function[1,5|1,4] ident[5,11] right-parenthesis[11,12] delim[12,13] ident[13,16] right-square-bracket[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,19] block[17,19]
    prelude: SimpleBlock[0,17] value="["
      value[0]: Function[1,12] name="var" name[1,4]
        value: Ident[5,11] value="--test"
      value[1]: Delim[12,13] value="="
      value[2]: Ident[13,16] value="foo"
  rules[1]: QualifiedRule[19,30] block[19,30]
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[var(--test)=foo] {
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
[var(--test)=foo]{}{color:red}
```

## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,26] right-curly-bracket[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="p" name[2,3] value[4,28]
      value: Function[4,28] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: SimpleBlock[15,27] value="{"
          value[0]: Delim[16,17] value="!"
          value[1]: Ident[17,26] value="important"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, {!important});
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,{!important})}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,{!important})}
```

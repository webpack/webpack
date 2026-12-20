## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] left-parenthesis[15,16] left-square-bracket[16,17] right-parenthesis[17,18] right-square-bracket[18,19] right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: SimpleBlock[15,20] value="("
          value: SimpleBlock[16,19] value="["
            value: RightParenthesis[17,18] value=")"
        value[3]: RightCurlyBracket[20,21] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, ([)])});
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,([)])})}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,([)])}
```

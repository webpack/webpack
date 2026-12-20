## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,13|9,12] ident[13,18] whitespace[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="margin" name[2,8] value[9,28]
      value: Function[9,28] name="var" name[9,12]
        value[0]: Ident[13,18] value="--g)"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Function[19,27] name="var" name[19,22]
          value: Ident[23,26] value="--g"
        value[3]: RightCurlyBracket[27,28] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--g\) var(--g)});
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--g\) var(--g)})}
```

## prints {"environment":{"browsers":["chrome 80"]},"mode":"minify"}: code

```
a{margin:var(--g\) var(--g)})}
```

## prints {"mode":"copy"}: code

```
a{margin:var(--g\) var(--g)}
```

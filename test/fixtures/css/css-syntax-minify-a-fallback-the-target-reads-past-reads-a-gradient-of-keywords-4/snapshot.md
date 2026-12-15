## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] function[28,44|28,43] ident[44,47] comma[47,48] function[48,52|48,51] ident[52,55] right-parenthesis[55,56] right-parenthesis[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,57] name="background" name[17,27] value[28,57]
      value: Function[28,57] name="linear-gradient" name[28,43]
        value[0]: Ident[44,47] value="red"
        value[1]: Comma[47,48] value=","
        value[2]: Function[48,56] name="var" name[48,51]
          value: Ident[52,55] value="--c"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background: linear-gradient(red, var(--c));
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background:linear-gradient(red,var(--c))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background:linear-gradient(red,var(--c))}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:linear-gradient(red,var(--c))}
```

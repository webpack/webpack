## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,32] whitespace[32,33] function[33,37|33,36] ident[37,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="text-decoration-line" name[2,22] value[23,41]
      value[0]: Ident[23,32] value="UNDERLINE"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Function[33,41] name="var" name[33,36]
        value: Ident[37,40] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: UNDERLINE var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration-line:UNDERLINE var(--x)}
```

## prints {"mode":"copy"}: code

```
a{text-decoration-line:UNDERLINE var(--x)}
```

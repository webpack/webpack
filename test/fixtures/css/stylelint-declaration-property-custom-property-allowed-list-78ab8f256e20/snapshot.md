## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,13|9,12] ident[13,18] right-parenthesis[18,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="top" name[4,7] value[9,19]
      value: Function[9,19] name="var" name[9,12]
        value: Ident[13,18] value="--baz"
```

## prints {"mode":"beautify"}: code

```
a {
  top: var(--baz);
}

```

## prints {"mode":"minify"}: code

```
a{top:var(--baz)}
```

## prints {"mode":"copy"}: code

```
a { top: var(--baz); }
```

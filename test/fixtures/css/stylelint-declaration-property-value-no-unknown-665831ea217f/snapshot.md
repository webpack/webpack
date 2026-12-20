## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] ident[17,24] colon[24,25] whitespace[25,26] function[26,30|26,29] ident[30,35] right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="--bar" name[4,9] value[11,15]
      value: Ident[11,15] value="auto"
    declarations[1]: Declaration[17,36] name="padding" name[17,24] value[26,36]
      value: Function[26,36] name="var" name[26,29]
        value: Ident[30,35] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  --bar: auto;
  padding: var(--bar);
}

```

## prints {"mode":"minify"}: code

```
a{--bar:auto;padding:var(--bar)}
```

## prints {"mode":"copy"}: code

```
a { --bar: auto; padding: var(--bar); }
```

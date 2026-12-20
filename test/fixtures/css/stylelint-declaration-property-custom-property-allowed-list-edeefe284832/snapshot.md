## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,21] right-parenthesis[21,22] whitespace[22,23] ident[23,28] whitespace[28,29] function[29,33|29,32] ident[33,38] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="border" name[4,10] value[12,39]
      value[0]: Function[12,22] name="var" name[12,15]
        value: Ident[16,21] value="--baz"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,28] value="solid"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Function[29,39] name="var" name[29,32]
        value: Ident[33,38] value="--qux"
```

## prints {"mode":"beautify"}: code

```
a {
  border: var(--baz) solid var(--qux);
}

```

## prints {"mode":"minify"}: code

```
a{border:var(--baz)solid var(--qux)}
```

## prints {"mode":"copy"}: code

```
a { border: var(--baz) solid var(--qux); }
```

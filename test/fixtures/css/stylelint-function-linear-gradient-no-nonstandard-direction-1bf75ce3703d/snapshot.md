## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] function[35,39|35,38] ident[39,51] right-parenthesis[51,52] right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[5,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,53] name="background" name[7,17] value[19,53]
      value: Function[19,53] name="linear-gradient" name[19,34]
        value: Function[35,52] name="var" name[35,38]
          value: Ident[39,51] value="--stop-color"
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(var(--stop-color));
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(var(--stop-color))}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(var(--stop-color)); }
```

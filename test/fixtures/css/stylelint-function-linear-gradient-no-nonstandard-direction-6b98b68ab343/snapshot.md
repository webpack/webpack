## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] function[35,39|35,38] ident[39,58] right-parenthesis[58,59] right-parenthesis[59,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[5,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,60] name="background" name[7,17] value[19,60]
      value: Function[19,60] name="linear-gradient" name[19,34]
        value: Function[35,59] name="var" name[35,38]
          value: Ident[39,58] value="--tw-gradient-stops"
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(var(--tw-gradient-stops));
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(var(--tw-gradient-stops))}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(var(--tw-gradient-stops)); }
```

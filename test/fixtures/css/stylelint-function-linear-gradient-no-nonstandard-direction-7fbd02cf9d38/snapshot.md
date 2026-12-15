## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] function[35,39|35,38] ident[39,56] right-parenthesis[56,57] comma[57,58] whitespace[58,59] function[59,63|59,62] ident[63,80] right-parenthesis[80,81] right-parenthesis[81,82] semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,85] block[5,85]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,82] name="background" name[7,17] value[19,82]
      value: Function[19,82] name="linear-gradient" name[19,34]
        value[0]: Function[35,57] name="var" name[35,38]
          value: Ident[39,56] value="--gradient-stop-1"
        value[1]: Comma[57,58] value=","
        value[2]: Whitespace[58,59] value=" "
        value[3]: Function[59,81] name="var" name[59,62]
          value: Ident[63,80] value="--gradient-stop-2"
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(var(--gradient-stop-1), var(--gradient-stop-2));
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(var(--gradient-stop-1),var(--gradient-stop-2))}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(var(--gradient-stop-1), var(--gradient-stop-2)); }
```

## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] function[35,39|35,38] ident[39,45] right-parenthesis[45,46] right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[5,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,47] name="background" name[7,17] value[19,47]
      value: Function[19,47] name="linear-gradient" name[19,34]
        value: Function[35,46] name="var" name[35,38]
          value: Ident[39,45] value="--stop"
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(var(--stop));
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(var(--stop))}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(var(--stop)); }
```

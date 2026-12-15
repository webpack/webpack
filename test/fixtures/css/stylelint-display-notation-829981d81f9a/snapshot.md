## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] function[19,23|19,22] ident[23,28] comma[28,29] whitespace[29,30] ident[30,34] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="display" name[4,11] value[13,35]
      value[0]: Ident[13,18] value="block"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Function[19,35] name="var" name[19,22]
        value[0]: Ident[23,28] value="--foo"
        value[1]: Comma[28,29] value=","
        value[2]: Whitespace[29,30] value=" "
        value[3]: Ident[30,34] value="flow"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block var(--foo, flow);
}

```

## prints {"mode":"minify"}: code

```
a{display:block var(--foo,flow)}
```

## prints {"mode":"copy"}: code

```
a { display: block var(--foo, flow); }
```

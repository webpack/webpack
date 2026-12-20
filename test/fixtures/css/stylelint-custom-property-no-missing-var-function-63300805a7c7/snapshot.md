## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,33] ident[33,38] colon[38,39] whitespace[39,40] function[40,44|40,43] ident[44,49] comma[49,50] whitespace[50,51] ident[51,56] right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,15] name="--foo" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[18,29] name="--bar" name[18,23] value[25,29]
      value: Ident[25,29] value="blue"
    declarations[2]: Declaration[33,57] name="color" name[33,38] value[40,57]
      value: Function[40,57] name="var" name[40,43]
        value[0]: Ident[44,49] value="--foo"
        value[1]: Comma[49,50] value=","
        value[2]: Whitespace[50,51] value=" "
        value[3]: Ident[51,56] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  --bar: blue;

  color: var(--foo, --bar);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;--bar:blue;color:var(--foo,--bar)}
```

## prints {"mode":"copy"}: code

```
a {
	--foo: red;
	--bar: blue;

	color: var(--foo, --bar);
}
```

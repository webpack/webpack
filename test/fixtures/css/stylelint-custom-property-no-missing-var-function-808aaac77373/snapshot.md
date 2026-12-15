## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] whitespace[45,48] ident[48,53] colon[53,54] whitespace[54,55] function[55,59|55,58] ident[59,64] comma[64,65] whitespace[65,66] function[66,70|66,69] ident[70,75] comma[75,76] whitespace[76,77] ident[77,82] right-parenthesis[82,83] right-parenthesis[83,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,15] name="--foo" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[18,29] name="--bar" name[18,23] value[25,29]
      value: Ident[25,29] value="blue"
    declarations[2]: Declaration[32,44] name="--baz" name[32,37] value[39,44]
      value: Ident[39,44] value="green"
    declarations[3]: Declaration[48,84] name="color" name[48,53] value[55,84]
      value: Function[55,84] name="var" name[55,58]
        value[0]: Ident[59,64] value="--foo"
        value[1]: Comma[64,65] value=","
        value[2]: Whitespace[65,66] value=" "
        value[3]: Function[66,83] name="var" name[66,69]
          value[0]: Ident[70,75] value="--bar"
          value[1]: Comma[75,76] value=","
          value[2]: Whitespace[76,77] value=" "
          value[3]: Ident[77,82] value="--baz"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  --bar: blue;
  --baz: green;

  color: var(--foo, var(--bar, --baz));
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;--bar:blue;--baz:green;color:var(--foo,var(--bar,--baz))}
```

## prints {"mode":"copy"}: code

```
a {
	--foo: red;
	--bar: blue;
	--baz: green;

	color: var(--foo, var(--bar, --baz));
}
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,28] semicolon[28,29] whitespace[29,32] ident[32,40] colon[40,41] whitespace[41,42] function[42,50|42,49] function[50,54|50,53] ident[54,59] comma[59,60] whitespace[60,61] ident[61,66] right-parenthesis[66,67] right-parenthesis[67,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[2,71]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,15] name="--foo" name[5,10] value[12,15]
      value: Ident[12,15] value="qux"
    declarations[1]: Declaration[18,28] name="--bar" name[18,23] value[25,28]
      value: Ident[25,28] value="baz"
    declarations[2]: Declaration[32,68] name="position" name[32,40] value[42,68]
      value: Function[42,68] name="running" name[42,49]
        value: Function[50,67] name="var" name[50,53]
          value[0]: Ident[54,59] value="--foo"
          value[1]: Comma[59,60] value=","
          value[2]: Whitespace[60,61] value=" "
          value[3]: Ident[61,66] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: qux;
  --bar: baz;

  position: running(var(--foo, --bar));
}

```

## prints {"mode":"minify"}: code

```
a{--foo:qux;--bar:baz;position:running(var(--foo,--bar))}
```

## prints {"mode":"copy"}: code

```
a {
	--foo: qux;
	--bar: baz;

	position: running(var(--foo, --bar));
}
```

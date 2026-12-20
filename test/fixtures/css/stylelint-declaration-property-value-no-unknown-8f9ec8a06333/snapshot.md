## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,11] colon[11,12] whitespace[12,13] comment[13,84|15,82|13,15]/* whitespace[84,90] ident[90,93] semicolon[93,94] whitespace[94,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[0,99] block[2,99]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,93] name="top" name[8,11] value[90,93]
      value: Ident[90,93] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  top: /* stylelint-disable-next-line declaration-property-value-no-unknown */ red;
}

```

## prints {"mode":"minify"}: code

```
a{top:red}
```

## prints {"mode":"copy"}: code

```
a {
				top: /* stylelint-disable-next-line declaration-property-value-no-unknown */
					red;
			}
```

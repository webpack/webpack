## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] comment[23,30|25,28|23,25]/* right-parenthesis[30,31] whitespace[31,32] ident[32,35] whitespace[35,36] left-square-bracket[36,37] ident[37,38] right-square-bracket[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,43] ident[43,44] whitespace[44,45] left-curly-bracket[45,46] whitespace[46,49] ident[49,50] colon[50,51] whitespace[51,52] ident[52,53] semicolon[53,54] whitespace[54,56] right-curly-bracket[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,59] name="media" name[1,6] block[40,59]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[4]: Whitespace[22,23] value=" "
    prelude[2]: Whitespace[31,32] value=" "
    prelude[3]: Ident[32,35] value="and"
    prelude[4]: Whitespace[35,36] value=" "
    prelude[5]: SimpleBlock[36,39] value="["
      value: Ident[37,38] value="x"
    prelude[6]: Whitespace[39,40] value=" "
    rules: QualifiedRule[43,57] block[45,57]
      prelude[0]: Ident[43,44] value="a"
      prelude[1]: Whitespace[44,45] value=" "
      declarations: Declaration[49,53] name="b" name[49,50] value[52,53]
        value: Ident[52,53] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px /* k */) and [x] {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px) and [x]{a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (min-width: 1px /* k */) and [x] {
	a {
		b: c;
	}
}

```

## prints {"mode":"beautify","visit":{"types":["Dimension"],"exit":false,"at":[{"type":"Dimension","do":"setValue","args":[2]}]}}: code

```
@media (min-width: 2px /* k */) and [x] {
  a {
    b: c;
  }
}

```

## prints {"mode":"beautify","visit":{"types":["Dimension"],"exit":false,"at":[{"type":"Dimension","do":"setValue","args":[2]}]}}: visits

```
Dimension[19,22] !setValue
```

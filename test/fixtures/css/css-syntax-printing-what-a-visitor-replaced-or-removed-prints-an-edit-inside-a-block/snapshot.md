## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] ident[17,20] colon[20,21] whitespace[21,22] ident[22,25] whitespace[25,26] comment[26,33|28,31|26,28]/* right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,44] ident[44,45] colon[45,46] whitespace[46,47] ident[47,48] semicolon[48,49] whitespace[49,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,54] name="container" name[1,10] block[35,54]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,34] name="style" name[11,16]
      value[0]: Ident[17,20] value="--a"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Ident[22,25] value="red"
      value[4]: Whitespace[25,26] value=" "
    prelude[2]: Whitespace[34,35] value=" "
    rules: QualifiedRule[38,52] block[40,52]
      prelude[0]: Ident[38,39] value="a"
      prelude[1]: Whitespace[39,40] value=" "
      declarations: Declaration[44,48] name="b" name[44,45] value[47,48]
        value: Ident[47,48] value="c"
```

## prints {"mode":"beautify"}: code

```
@container style(--a: red /* k */) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@container style(--a: red /* k */){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@container style(--a: red /* k */) {
	a {
		b: c;
	}
}

```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"red","do":"setValue","args":["blue"]}]}}: code

```
@container style(--a: blue ){a{b:c}}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"red","do":"setValue","args":["blue"]}]}}: visits

```
Ident[17,20]
Ident[22,25] !setValue
Ident[38,39]
Ident[47,48]
```

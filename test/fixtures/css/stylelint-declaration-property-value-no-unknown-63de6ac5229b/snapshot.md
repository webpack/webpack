## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] at-keyword[19,28|20,28] whitespace[28,29] ident[29,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,38] ident[38,44] colon[44,45] whitespace[45,46] ident[46,58] semicolon[58,59] whitespace[59,61] ident[61,69] colon[69,70] whitespace[70,71] ident[71,76] semicolon[76,77] whitespace[77,79] ident[79,92] colon[92,93] whitespace[93,94] hash[94,101|95,101]# semicolon[101,102] whitespace[102,103] right-curly-bracket[103,104] end=104
```

## parses: tree

```
Stylesheet[0,104]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
  rules[1]: AtRule[19,104] name="property" name[20,28] block[35,104]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,34] value="--foo"
    prelude[2]: Whitespace[34,35] value=" "
    declarations[0]: Declaration[38,58] name="syntax" name[38,44] value[46,58]
      value: Ident[46,58] value="not-a-string"
    declarations[1]: Declaration[61,76] name="inherits" name[61,69] value[71,76]
      value: Ident[71,76] value="false"
    declarations[2]: Declaration[79,101] name="initial-value" name[79,92] value[94,101]
      value: Hash[94,101] value="c0ffee" id name[95,101]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 10px;
}
@property --foo {
  syntax: not-a-string;
  inherits: false;
  initial-value: #c0ffee;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10px}@property --foo{syntax:not-a-string;inherits:false;initial-value:#c0ffee}
```

## prints {"mode":"copy"}: code

```
a { --foo: 10px; }
@property --foo {
	syntax: not-a-string;
	inherits: false;
	initial-value: #c0ffee;
}
```

## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] at-keyword[19,28|20,28] whitespace[28,29] ident[29,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,38] ident[38,44] colon[44,45] whitespace[45,46] string[46,55|47,54] semicolon[55,56] whitespace[56,58] ident[58,66] colon[66,67] whitespace[67,68] ident[68,73] semicolon[73,74] whitespace[74,76] ident[76,89] colon[89,90] whitespace[90,91] hash[91,98|92,98]# semicolon[98,99] whitespace[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
  rules[1]: AtRule[19,101] name="property" name[20,28] block[35,101]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,34] value="--foo"
    prelude[2]: Whitespace[34,35] value=" "
    declarations[0]: Declaration[38,55] name="syntax" name[38,44] value[46,55]
      value: String[46,55] value="<color>" value[47,54]
    declarations[1]: Declaration[58,73] name="inherits" name[58,66] value[68,73]
      value: Ident[68,73] value="false"
    declarations[2]: Declaration[76,98] name="initial-value" name[76,89] value[91,98]
      value: Hash[91,98] value="c0ffee" id name[92,98]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 10px;
}
@property --foo {
  syntax: "<color>";
  inherits: false;
  initial-value: #c0ffee;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10px}@property --foo{syntax:"<color>";inherits:false;initial-value:#c0ffee}
```

## prints {"mode":"copy"}: code

```
a { --foo: 10px; }
@property --foo {
	syntax: "<color>";
	inherits: false;
	initial-value: #c0ffee;
}
```

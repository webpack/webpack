## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] right-parenthesis[20,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] at-keyword[25,34|26,34] whitespace[34,35] ident[35,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,44] ident[44,50] colon[50,51] whitespace[51,52] string[52,61|53,60] semicolon[61,62] whitespace[62,64] ident[64,72] colon[72,73] whitespace[73,74] ident[74,79] semicolon[79,80] whitespace[80,82] ident[82,95] colon[95,96] whitespace[96,97] hash[97,104|98,104]# semicolon[104,105] whitespace[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules[0]: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="--foo" name[4,9] value[11,21]
      value: Function[11,21] name="var" name[11,14]
        value: Ident[15,20] value="--bar"
  rules[1]: AtRule[25,107] name="property" name[26,34] block[41,107]
    prelude[0]: Whitespace[34,35] value=" "
    prelude[1]: Ident[35,40] value="--foo"
    prelude[2]: Whitespace[40,41] value=" "
    declarations[0]: Declaration[44,61] name="syntax" name[44,50] value[52,61]
      value: String[52,61] value="<color>" value[53,60]
    declarations[1]: Declaration[64,79] name="inherits" name[64,72] value[74,79]
      value: Ident[74,79] value="false"
    declarations[2]: Declaration[82,104] name="initial-value" name[82,95] value[97,104]
      value: Hash[97,104] value="c0ffee" id name[98,104]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: var(--bar);
}
@property --foo {
  syntax: "<color>";
  inherits: false;
  initial-value: #c0ffee;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:var(--bar)}@property --foo{syntax:"<color>";inherits:false;initial-value:#c0ffee}
```

## prints {"mode":"copy"}: code

```
a { --foo: var(--bar); }
@property --foo {
	syntax: "<color>";
	inherits: false;
	initial-value: #c0ffee;
}
```

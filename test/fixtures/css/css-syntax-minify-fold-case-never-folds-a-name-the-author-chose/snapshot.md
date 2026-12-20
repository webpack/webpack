## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] left-curly-bracket[15,16] percentage[16,18|16,17]integer left-curly-bracket[18,19] ident[19,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] number[39,40]integer semicolon[40,41] ident[41,46] colon[46,47] function[47,51|47,50] ident[51,56] right-parenthesis[56,57] semicolon[57,58] ident[58,72] colon[72,73] ident[73,77] right-curly-bracket[77,78] hash[78,82|79,82]# left-curly-bracket[82,83] ident[83,92] colon[92,93] ident[93,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules[0]: AtRule[0,30] name="keyframes" name[1,10] block[15,30]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="Spin"
    rules: QualifiedRule[16,29] block[18,29]
      prelude: Percentage[16,18] value=0 integer value[16,17]
      declarations: Declaration[19,28] name="opacity" name[19,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
  rules[1]: QualifiedRule[30,78] block[32,78]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="a"
    declarations[0]: Declaration[33,40] name="--Foo" name[33,38] value[39,40]
      value: Number[39,40] value=1 integer value[39,40]
    declarations[1]: Declaration[41,57] name="color" name[41,46] value[47,57]
      value: Function[47,57] name="var" name[47,50]
        value: Ident[51,56] value="--Foo"
    declarations[2]: Declaration[58,77] name="animation-name" name[58,72] value[73,77]
      value: Ident[73,77] value="Spin"
  rules[2]: QualifiedRule[78,98] block[82,98]
    prelude: Hash[78,82] value="Abc" id name[79,82]
    declarations: Declaration[83,97] name="grid-area" name[83,92] value[93,97]
      value: Ident[93,97] value="Foot"
```

## prints {"mode":"beautify"}: code

```
@keyframes Spin {
  0% {
    opacity: 0;
  }
}
.a {
  --Foo: 1;
  color: var(--Foo);
  animation-name: Spin;
}
#Abc {
  grid-area: Foot;
}

```

## prints {"mode":"minify"}: code

```
@keyframes Spin{0%{opacity:0}}.a{--Foo:1;color:var(--Foo);animation-name:Spin}#Abc{grid-area:Foot}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
@keyframes Spin{0%{opacity:0}}.a{--Foo:1;color:var(--Foo);animation-name:Spin}#Abc{grid-area:Foot}
```

## prints {"mode":"copy"}: code

```
@keyframes Spin{0%{opacity:0}}.a{--Foo:1;color:var(--Foo);animation-name:Spin}#Abc{grid-area:Foot}
```

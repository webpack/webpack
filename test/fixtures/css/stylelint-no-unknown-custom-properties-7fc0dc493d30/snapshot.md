## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] ident[37,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] whitespace[53,54] ident[54,67] colon[67,68] whitespace[68,69] hash[69,73|70,73]# semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] whitespace[76,77] ident[77,78] whitespace[78,79] left-curly-bracket[79,80] whitespace[80,81] ident[81,86] colon[86,87] whitespace[87,88] function[88,92|88,91] ident[92,97] right-parenthesis[97,98] semicolon[98,99] whitespace[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules[0]: AtRule[0,76] name="property" name[1,9] block[16,76]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations[0]: Declaration[18,35] name="syntax" name[18,24] value[26,35]
      value: String[26,35] value="<color>" value[27,34]
    declarations[1]: Declaration[37,52] name="inherits" name[37,45] value[47,52]
      value: Ident[47,52] value="false"
    declarations[2]: Declaration[54,73] name="initial-value" name[54,67] value[69,73]
      value: Hash[69,73] value="f00" id name[70,73]
  rules[1]: QualifiedRule[77,101] block[79,101]
    prelude[0]: Ident[77,78] value="a"
    prelude[1]: Whitespace[78,79] value=" "
    declarations: Declaration[81,98] name="color" name[81,86] value[88,98]
      value: Function[88,98] name="var" name[88,91]
        value: Ident[92,97] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
  inherits: false;
  initial-value: #f00;
}
a {
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>";inherits:false;initial-value:#f00}a{color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>"; inherits: false; initial-value: #f00; }
a { color: var(--foo); }
```

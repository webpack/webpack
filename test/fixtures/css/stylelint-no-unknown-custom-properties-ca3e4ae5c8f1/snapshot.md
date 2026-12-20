## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,15|12,15]# semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] function[24,28|24,27] ident[28,33] comma[33,34] whitespace[34,35] function[35,39|35,38] ident[39,44] right-parenthesis[44,45] right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Hash[11,15] value="f00" id name[12,15]
    declarations[1]: Declaration[17,46] name="color" name[17,22] value[24,46]
      value: Function[24,46] name="var" name[24,27]
        value[0]: Ident[28,33] value="--bar"
        value[1]: Comma[33,34] value=","
        value[2]: Whitespace[34,35] value=" "
        value[3]: Function[35,45] name="var" name[35,38]
          value: Ident[39,44] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: #f00;
  color: var(--bar, var(--foo));
}

```

## prints {"mode":"minify"}: code

```
a{--foo:#f00;color:var(--bar,var(--foo))}
```

## prints {"mode":"copy"}: code

```
a { --foo: #f00; color: var(--bar, var(--foo)); }
```

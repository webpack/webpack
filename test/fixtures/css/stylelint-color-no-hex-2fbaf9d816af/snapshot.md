## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] hash[17,21|18,21]# right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="color" name[4,9] value[11,22]
      value: Function[11,22] name="--foo" name[11,16]
        value: Hash[17,21] value="fff" id name[18,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: --foo(#fff);
}

```

## prints {"mode":"minify"}: code

```
a{color:--foo(#fff)}
```

## prints {"mode":"copy"}: code

```
a { color: --foo(#fff); }
```

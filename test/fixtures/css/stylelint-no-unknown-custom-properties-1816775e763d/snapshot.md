## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] hash[11,15|12,15]# semicolon[15,16] whitespace[16,17] ident[17,23] colon[23,24] whitespace[24,25] ident[25,30] whitespace[30,31] function[31,35|31,34] ident[35,40] right-parenthesis[40,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Hash[11,15] value="f00" id name[12,15]
    declarations[1]: Declaration[17,41] name="border" name[17,23] value[25,41]
      value[0]: Ident[25,30] value="solid"
      value[1]: Whitespace[30,31] value=" "
      value[2]: Function[31,41] name="var" name[31,34]
        value: Ident[35,40] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: #f00;
  border: solid var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:#f00;border:solid var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: #f00; border: solid var(--foo); }
```

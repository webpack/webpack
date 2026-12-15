## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] whitespace[8,9] comment[9,16|11,14|9,11]/* whitespace[16,17] ident[17,23] whitespace[23,24] comment[24,31|26,29|24,26]/* whitespace[31,32] comma[32,33] whitespace[33,34] comment[34,41|36,39|34,36]/* whitespace[41,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="p" name[2,3] value[4,43]
      value: Function[4,43] name="var" name[4,7]
        value[0]: Whitespace[8,9] value=" "
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,23] value="--name"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Whitespace[31,32] value=" "
        value[5]: Comma[32,33] value=","
        value[6]: Whitespace[33,34] value=" "
        value[7]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(/* 1 */ --name /* 2 */, /* 3 */);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,)}
```

## prints {"mode":"copy"}: code

```
a{p:var( /* 1 */ --name /* 2 */ , /* 3 */ )}
```

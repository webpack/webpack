## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] hash[7,9|8,9]# left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] right-curly-bracket[20,21] at-keyword[21,27|22,27] left-curly-bracket[27,28] hash[28,30|29,30]# left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,42] right-curly-bracket[42,43] hash[43,45|44,45]# left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,55] semicolon[55,56] ident[56,61] colon[61,62] ident[62,73] right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: AtRule[0,21] name="layer" name[1,6] block[6,21]
    rules: QualifiedRule[7,20] block[9,20]
      prelude: Hash[7,9] value="t" id name[8,9]
      declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
        value: Ident[16,19] value="red"
  rules[1]: AtRule[21,75] name="layer" name[22,27] block[27,75]
    rules[0]: QualifiedRule[28,43] block[30,43]
      prelude: Hash[28,30] value="t" id name[29,30]
      declarations: Declaration[31,42] name="color" name[31,36] value[37,42]
        value: Ident[37,42] value="green"
    rules[1]: QualifiedRule[43,74] block[45,74]
      prelude: Hash[43,45] value="t" id name[44,45]
      declarations[0]: Declaration[46,55] name="color" name[46,51] value[52,55]
        value: Ident[52,55] value="red"
      declarations[1]: Declaration[56,73] name="color" name[56,61] value[62,73]
        value: Ident[62,73] value="revert-rule"
```

## prints {"mode":"beautify"}: code

```
@layer {
  #t {
    color: red;
  }
}
@layer {
  #t {
    color: green;
  }
  #t {
    color: red;
    color: revert-rule;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{#t{color:red}}@layer{#t{color:green}#t{color:red;color:revert-rule}}
```

## prints {"mode":"copy"}: code

```
@layer{#t{color:red}}@layer{#t{color:green}#t{color:red;color:revert-rule}}
```

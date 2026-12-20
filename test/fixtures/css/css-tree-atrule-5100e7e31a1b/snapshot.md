## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] string[21,35|22,34] left-curly-bracket[35,36] at-keyword[36,47|37,47] left-curly-bracket[47,48] ident[48,55] colon[55,56] number[56,57]integer right-curly-bracket[57,58] at-keyword[58,68|59,68] left-curly-bracket[68,69] ident[69,76] colon[76,77] number[77,78]integer right-curly-bracket[78,79] at-keyword[79,89|80,89] left-curly-bracket[89,90] ident[90,95] colon[95,96] number[96,97]integer right-curly-bracket[97,98] at-keyword[98,104|99,104] left-curly-bracket[104,105] ident[105,111] colon[111,112] number[112,113]integer right-curly-bracket[113,114] at-keyword[114,131|115,131] left-curly-bracket[131,132] ident[132,136] colon[136,137] number[137,138]integer right-curly-bracket[138,139] right-curly-bracket[139,140] end=140
```

## parses: tree

```
Stylesheet[0,140]
  rules: AtRule[0,140] name="font-feature-values" name[1,20] block[35,140]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: String[21,35] value="Another Font" value[22,34]
    rules[0]: AtRule[36,58] name="annotation" name[37,47] block[47,58]
      declarations: Declaration[48,57] name="circled" name[48,55] value[56,57]
        value: Number[56,57] value=1 integer value[56,57]
    rules[1]: AtRule[58,79] name="ornaments" name[59,68] block[68,79]
      declarations: Declaration[69,78] name="fleuron" name[69,76] value[77,78]
        value: Number[77,78] value=1 integer value[77,78]
    rules[2]: AtRule[79,98] name="stylistic" name[80,89] block[89,98]
      declarations: Declaration[90,97] name="alt-a" name[90,95] value[96,97]
        value: Number[96,97] value=1 integer value[96,97]
    rules[3]: AtRule[98,114] name="swash" name[99,104] block[104,114]
      declarations: Declaration[105,113] name="swash1" name[105,111] value[112,113]
        value: Number[112,113] value=1 integer value[112,113]
    rules[4]: AtRule[114,139] name="historical-forms" name[115,131] block[131,139]
      declarations: Declaration[132,138] name="hist" name[132,136] value[137,138]
        value: Number[137,138] value=1 integer value[137,138]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values "Another Font" {
  @annotation {
    circled: 1;
  }
  @ornaments {
    fleuron: 1;
  }
  @stylistic {
    alt-a: 1;
  }
  @swash {
    swash1: 1;
  }
  @historical-forms {
    hist: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values "Another Font"{@annotation{circled:1}@ornaments{fleuron:1}@stylistic{alt-a:1}@swash{swash1:1}@historical-forms{hist:1}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values "Another Font"{@annotation{circled:1}@ornaments{fleuron:1}@stylistic{alt-a:1}@swash{swash1:1}@historical-forms{hist:1}}
```

## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] comment[25,44|27,42|25,27]/* ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,56] right-curly-bracket[56,57] comment[57,69|59,67|57,59]/* ident[69,70] left-curly-bracket[70,71] ident[71,77] colon[77,78] number[78,79]integer right-curly-bracket[79,80] comment[80,91|82,89|80,82]/* end=91
```

## parses: tree

```
Stylesheet[13,91]
  rules[0]: QualifiedRule[13,25] block[14,25]
    prelude: Ident[13,14] value="a"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
  rules[1]: QualifiedRule[44,57] block[45,57]
    prelude: Ident[44,45] value="b"
    declarations: Declaration[46,56] name="color" name[46,51] value[52,56]
      value: Ident[52,56] value="blue"
  rules[2]: QualifiedRule[69,80] block[70,80]
    prelude: Ident[69,70] value="c"
    declarations: Declaration[71,79] name="margin" name[71,77] value[78,79]
      value: Number[78,79] value=0 integer value[78,79]
```

## prints {"mode":"minify"}: code

```
a{color:red}b{color:blue}c{margin:0}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css","extractComments":"some"}}: code

```
a{color:red}b{color:blue}c{margin:0}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css","extractComments":"some"}}: minimizer

```
{"map":{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["/**! three */a{color:red}/* @licence four */b{color:blue}/* @cc_on */c{margin:0}/* plain */"],"names":[],"mappings":"AAAa,YAA+B,aAAyB"},"extractedComments":["/**! three */","/* @licence four */"]}
```

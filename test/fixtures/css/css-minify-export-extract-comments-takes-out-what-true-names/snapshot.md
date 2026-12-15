## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] comment[22,33|24,31|22,24]/* ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,45] right-curly-bracket[45,46] comment[46,56|48,54|46,48]/* comment[56,74|58,72|56,58]/* ident[74,75] left-curly-bracket[75,76] ident[76,82] colon[82,83] number[83,84]integer right-curly-bracket[84,85] comment[85,114|87,112|85,87]/* end=114
```

## parses: tree

```
Stylesheet[10,114]
  rules[0]: QualifiedRule[10,22] block[11,22]
    prelude: Ident[10,11] value="a"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[33,46] block[34,46]
    prelude: Ident[33,34] value="b"
    declarations: Declaration[35,45] name="color" name[35,40] value[41,45]
      value: Ident[41,45] value="blue"
  rules[2]: QualifiedRule[74,85] block[75,85]
    prelude: Ident[74,75] value="c"
    declarations: Declaration[76,84] name="margin" name[76,82] value[83,84]
      value: Number[83,84] value=0 integer value[83,84]
```

## prints {"mode":"beautify"}: code

```
/*! one */
a {
  color: red;
} /* plain */
b {
  color: blue;
} /*! one */ /* @license two */
c {
  margin: 0;
} /*# sourceMappingURL=a.map */

```

## prints {"mode":"minify"}: code

```
/*! one */a{color:red}b{color:blue}/*! one *//* @license two */c{margin:0}
```

## prints {"mode":"copy"}: code

```
/*! one */a{color:red}/* plain */b{color:blue}/*! one *//* @license two */c{margin:0}/*# sourceMappingURL=a.map */
```

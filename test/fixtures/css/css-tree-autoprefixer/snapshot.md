## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,9] ident[9,23] colon[23,24] whitespace[24,25] function[25,30|25,29] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,48] ident[48,54] colon[54,55] whitespace[55,56] function[56,61|56,60] dimension[61,64|61,62|62,64]integer right-parenthesis[64,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] whitespace[68,69] delim[69,70] ident[70,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,78] ident[78,100] colon[100,101] whitespace[101,102] dimension[102,106|102,104|104,106]integer semicolon[106,107] whitespace[107,120] ident[120,139] colon[139,140] whitespace[140,141] dimension[141,145|141,143|143,145]integer semicolon[145,146] whitespace[146,147] right-curly-bracket[147,148] whitespace[148,150] comment[150,539|152,537|150,152]/* whitespace[539,540] end=540
```

## parses: tree

```
Stylesheet[0,540]
  rules[0]: QualifiedRule[0,68] block[3,68]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[9,34] name="-webkit-fi1ter" name[9,23] value[25,34]
      value: Function[25,34] name="blur" name[25,29]
        value: Dimension[30,33] name="px" value=5 integer name[31,33] value[30,31]
    declarations[1]: Declaration[48,65] name="filter" name[48,54] value[56,65]
      value: Function[56,65] name="blur" name[56,60]
        value: Dimension[61,64] name="px" value=5 integer name[62,64] value[61,62]
  rules[1]: QualifiedRule[69,148] block[72,148]
    prelude[0]: Delim[69,70] value="."
    prelude[1]: Ident[70,71] value="b"
    prelude[2]: Whitespace[71,72] value=" "
    declarations[0]: Declaration[78,106] name="-webkit-padding-before" name[78,100] value[102,106]
      value: Dimension[102,106] name="px" value=10 integer name[104,106] value[102,104]
    declarations[1]: Declaration[120,145] name="padding-block-start" name[120,139] value[141,145]
      value: Dimension[141,145] name="px" value=10 integer name[143,145] value[141,143]
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-fi1ter: blur(5px);
  filter: blur(5px);
}
.b {
  -webkit-padding-before: 10px;
  padding-block-start: 10px;
}

/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNvdXJjZS5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSwwQkFBa0I7WUFBbEIsa0JBQWtCO0NBQ3JCO0FBQ0Q7SUFDSSw2QkFBMEI7WUFBMUIsMEJBQTBCO0NBQzdCIiwiZmlsZSI6InNvdXJjZS5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuYSB7XG4gICAgZmlsdGVyOiBibHVyKDVweCk7XG59XG4uYiB7XG4gICAgcGFkZGluZy1ibG9jay1zdGFydDogMTBweDtcbn1cbiJdfQ== */

```

## prints {"mode":"minify"}: code

```
.a{-webkit-fi1ter:blur(5px);filter:blur(5px)}.b{-webkit-padding-before:10px;padding-block-start:10px}
```

## prints {"mode":"copy"}: code

```
.a {
    -webkit-fi1ter: blur(5px);
            filter: blur(5px);
}
.b {
    -webkit-padding-before: 10px;
            padding-block-start: 10px;
}

/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNvdXJjZS5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7SUFDSSwwQkFBa0I7WUFBbEIsa0JBQWtCO0NBQ3JCO0FBQ0Q7SUFDSSw2QkFBMEI7WUFBMUIsMEJBQTBCO0NBQzdCIiwiZmlsZSI6InNvdXJjZS5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuYSB7XG4gICAgZmlsdGVyOiBibHVyKDVweCk7XG59XG4uYiB7XG4gICAgcGFkZGluZy1ibG9jay1zdGFydDogMTBweDtcbn1cbiJdfQ== */

```

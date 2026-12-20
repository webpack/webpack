## tokenizes: tokens

```
comment[0,6|2,4|0,2]/* ident[6,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] dimension[12,15|12,13|13,15]integer comment[15,21|17,19|15,17]/* dimension[21,24|21,22|22,24]integer semicolon[24,25] ident[25,28] colon[28,29] dimension[29,32|29,30|30,32]integer comment[32,37|34,35|32,34]/* dimension[37,40|37,38|38,40]integer semicolon[40,41] ident[41,44] colon[44,45] dimension[45,48|45,46|46,48]integer comment[48,54|50,52|48,50]/* dimension[54,57|54,55|55,57]integer right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[6,58]
  rules: QualifiedRule[6,58] block[7,58]
    prelude: Ident[6,7] value="a"
    declarations[0]: Declaration[8,24] name="--x" name[8,11] value[12,24]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
    declarations[1]: Declaration[25,40] name="--y" name[25,28] value[29,40]
      value[0]: Dimension[29,32] name="px" value=3 integer name[30,32] value[29,30]
      value[1]: Dimension[37,40] name="px" value=4 integer name[38,40] value[37,38]
    declarations[2]: Declaration[41,57] name="--z" name[41,44] value[45,57]
      value[0]: Dimension[45,48] name="px" value=5 integer name[46,48] value[45,46]
      value[1]: Dimension[54,57] name="px" value=6 integer name[55,57] value[54,55]
```

## prints {"mode":"beautify"}: code

```
/*!t*/
a {
  --x: 1px/*!k*/2px;
  --y: 3px/*c*/4px;
  --z: 5px/*!j*/6px;
}

```

## prints {"mode":"minify"}: code

```
/*!t*/a{--x:1px/*!k*/2px;--y:3px 4px;--z:5px/*!j*/6px}
```

## prints {"mode":"copy"}: code

```
/*!t*/a{--x:1px/*!k*/2px;--y:3px/*c*/4px;--z:5px/*!j*/6px}
```

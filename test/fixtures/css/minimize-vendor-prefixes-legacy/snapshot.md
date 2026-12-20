## tokenizes: tokens

```
comment[0,151|2,149|0,2]/* whitespace[151,153] comment[153,203|155,201|153,155]/* whitespace[203,204] delim[204,205] ident[205,208] whitespace[208,209] left-curly-bracket[209,210] whitespace[210,211] ident[211,216] colon[216,217] whitespace[217,218] number[218,219]integer semicolon[219,220] whitespace[220,221] ident[221,230] colon[230,231] whitespace[231,232] number[232,233]integer semicolon[233,234] whitespace[234,235] ident[235,245] colon[245,246] whitespace[246,247] dimension[247,250|247,248|248,250]integer whitespace[250,251] right-curly-bracket[251,252] whitespace[252,253] comment[253,335|255,333|253,255]/* whitespace[335,336] delim[336,337] ident[337,341] whitespace[341,342] left-curly-bracket[342,343] whitespace[343,344] ident[344,353] colon[353,354] whitespace[354,355] number[355,356]integer semicolon[356,357] whitespace[357,358] ident[358,369] colon[369,370] whitespace[370,371] number[371,372]integer semicolon[372,373] whitespace[373,374] ident[374,384] colon[384,385] whitespace[385,386] dimension[386,389|386,387|387,389]integer whitespace[389,390] right-curly-bracket[390,391] whitespace[391,392] comment[392,436|394,434|392,394]/* whitespace[436,437] delim[437,438] ident[438,441] whitespace[441,442] left-curly-bracket[442,443] whitespace[443,444] ident[444,455] colon[455,456] whitespace[456,457] ident[457,467] semicolon[467,468] whitespace[468,469] ident[469,484] colon[484,485] whitespace[485,486] ident[486,498] whitespace[498,499] right-curly-bracket[499,500] whitespace[500,501] comment[501,577|503,575|501,503]/* whitespace[577,578] delim[578,579] ident[579,582] whitespace[582,583] left-curly-bracket[583,584] whitespace[584,585] ident[585,598] colon[598,599] whitespace[599,600] ident[600,607] whitespace[607,608] right-curly-bracket[608,609] whitespace[609,610] comment[610,677|612,675|610,612]/* whitespace[677,678] delim[678,679] ident[679,682] whitespace[682,683] left-curly-bracket[683,684] whitespace[684,685] ident[685,695] colon[695,696] whitespace[696,697] ident[697,701] whitespace[701,702] ident[702,708] whitespace[708,709] right-curly-bracket[709,710] whitespace[710,711] comment[711,778|713,776|711,713]/* whitespace[778,779] delim[779,780] ident[780,783] whitespace[783,784] left-curly-bracket[784,785] whitespace[785,786] ident[786,791] colon[791,792] whitespace[792,793] number[793,794]integer whitespace[794,795] right-curly-bracket[795,796] whitespace[796,797] comment[797,949|799,947|797,799]/* whitespace[949,950] delim[950,951] ident[951,954] whitespace[954,955] left-curly-bracket[955,956] whitespace[956,957] ident[957,976] colon[976,977] whitespace[977,978] ident[978,982] semicolon[982,983] whitespace[983,984] ident[984,995] colon[995,996] whitespace[996,997] ident[997,1001] whitespace[1001,1002] right-curly-bracket[1002,1003] whitespace[1003,1004] end=1004
```

## parses: tree

```
Stylesheet[151,1004]
  rules[0]: QualifiedRule[204,252] block[209,252]
    prelude[0]: Delim[204,205] value="."
    prelude[1]: Ident[205,208] value="t01"
    prelude[2]: Whitespace[208,209] value=" "
    declarations[0]: Declaration[211,219] name="order" name[211,216] value[218,219]
      value: Number[218,219] value=1 integer value[218,219]
    declarations[1]: Declaration[221,233] name="flex-grow" name[221,230] value[232,233]
      value: Number[232,233] value=2 integer value[232,233]
    declarations[2]: Declaration[235,251] name="flex-basis" name[235,245] value[247,250]
      value: Dimension[247,250] name="px" value=4 integer name[248,250] value[247,248]
  rules[1]: QualifiedRule[336,391] block[342,391]
    prelude[0]: Delim[336,337] value="."
    prelude[1]: Ident[337,341] value="t01b"
    prelude[2]: Whitespace[341,342] value=" "
    declarations[0]: Declaration[344,356] name="flex-grow" name[344,353] value[355,356]
      value: Number[355,356] value=2 integer value[355,356]
    declarations[1]: Declaration[358,372] name="flex-shrink" name[358,369] value[371,372]
      value: Number[371,372] value=3 integer value[371,372]
    declarations[2]: Declaration[374,390] name="flex-basis" name[374,384] value[386,389]
      value: Dimension[386,389] name="px" value=4 integer name[387,389] value[386,387]
  rules[2]: QualifiedRule[437,500] block[442,500]
    prelude[0]: Delim[437,438] value="."
    prelude[1]: Ident[438,441] value="t02"
    prelude[2]: Whitespace[441,442] value=" "
    declarations[0]: Declaration[444,467] name="align-items" name[444,455] value[457,467]
      value: Ident[457,467] value="flex-start"
    declarations[1]: Declaration[469,499] name="justify-content" name[469,484] value[486,498]
      value: Ident[486,498] value="space-around"
  rules[3]: QualifiedRule[578,609] block[583,609]
    prelude[0]: Delim[578,579] value="."
    prelude[1]: Ident[579,582] value="t03"
    prelude[2]: Whitespace[582,583] value=" "
    declarations: Declaration[585,608] name="align-content" name[585,598] value[600,607]
      value: Ident[600,607] value="inherit"
  rules[4]: QualifiedRule[678,710] block[683,710]
    prelude[0]: Delim[678,679] value="."
    prelude[1]: Ident[679,682] value="t04"
    prelude[2]: Whitespace[682,683] value=" "
    declarations: Declaration[685,709] name="align-self" name[685,695] value[697,708]
      value[0]: Ident[697,701] value="safe"
      value[1]: Whitespace[701,702] value=" "
      value[2]: Ident[702,708] value="center"
  rules[5]: QualifiedRule[779,796] block[784,796]
    prelude[0]: Delim[779,780] value="."
    prelude[1]: Ident[780,783] value="t05"
    prelude[2]: Whitespace[783,784] value=" "
    declarations: Declaration[786,795] name="order" name[786,791] value[793,794]
      value: Number[793,794] value=2 integer value[793,794]
  rules[6]: QualifiedRule[950,1003] block[955,1003]
    prelude[0]: Delim[950,951] value="."
    prelude[1]: Ident[951,954] value="t06"
    prelude[2]: Whitespace[954,955] value=" "
    declarations[0]: Declaration[957,982] name="-webkit-user-select" name[957,976] value[978,982]
      value: Ident[978,982] value="none"
    declarations[1]: Declaration[984,1002] name="user-select" name[984,995] value[997,1001]
      value: Ident[997,1001] value="none"
```

## prints {"mode":"beautify"}: code

```
/* IE 10 read the 2012 flexbox draft, which renamed the properties rather than
   prefixing them — and renamed the keywords of four of them with it. */

/*! a rename whose values IE 10 reads unchanged */
.t01 {
  order: 1;
  flex-grow: 2;
  flex-basis: 4px;
}
/*! all three merge first, and the same table renames the shorthand they became */
.t01b {
  flex-grow: 2;
  flex-shrink: 3;
  flex-basis: 4px;
}
/*! and one whose keywords it renamed too */
.t02 {
  align-items: flex-start;
  justify-content: space-around;
}
/*! a CSS-wide keyword is every property's, so it carries through the map */
.t03 {
  align-content: inherit;
}
/*! a value the renamed property cannot read gets no copy at all */
.t04 {
  align-self: safe center;
}
/*! the rename IE 10 spelled `-ms-flex-order`, never `-ms-order` */
.t05 {
  order: 2;
}
/*! a prefixed spelling no target needs is dropped once its twin turns up, and
   a rename is stripped by name rather than by pulling a prefix off it */
.t06 {
  -webkit-user-select: none;
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
/*! a rename whose values IE 10 reads unchanged */.t01{order:1;flex-grow:2;flex-basis:4px}/*! all three merge first, and the same table renames the shorthand they became */.t01b{flex:2 3 4px}/*! and one whose keywords it renamed too */.t02{align-items:flex-start;justify-content:space-around}/*! a CSS-wide keyword is every property's, so it carries through the map */.t03{align-content:inherit}/*! a value the renamed property cannot read gets no copy at all */.t04{align-self:safe center}/*! the rename IE 10 spelled `-ms-flex-order`, never `-ms-order` */.t05{order:2}/*! a prefixed spelling no target needs is dropped once its twin turns up, and
   a rename is stripped by name rather than by pulling a prefix off it */.t06{-webkit-user-select:none;user-select:none}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
/*! a rename whose values IE 10 reads unchanged */.t01{-ms-flex-order:1;order:1;-ms-flex-positive:2;flex-grow:2;-ms-flex-preferred-size:4px;flex-basis:4px}/*! all three merge first, and the same table renames the shorthand they became */.t01b{-ms-flex:2 3 4px;flex:2 3 4px}/*! and one whose keywords it renamed too */.t02{-ms-flex-align:start;align-items:flex-start;-ms-flex-pack:distribute;justify-content:space-around}/*! a CSS-wide keyword is every property's, so it carries through the map */.t03{-ms-flex-line-pack:inherit;align-content:inherit}/*! a value the renamed property cannot read gets no copy at all */.t04{align-self:safe center}/*! the rename IE 10 spelled `-ms-flex-order`, never `-ms-order` */.t05{-ms-flex-order:2;order:2}/*! a prefixed spelling no target needs is dropped once its twin turns up, and
   a rename is stripped by name rather than by pulling a prefix off it */.t06{-ms-user-select:none;user-select:none}
```

## prints {"mode":"copy"}: code

```
/* IE 10 read the 2012 flexbox draft, which renamed the properties rather than
   prefixing them — and renamed the keywords of four of them with it. */

/*! a rename whose values IE 10 reads unchanged */
.t01 { order: 1; flex-grow: 2; flex-basis: 4px }
/*! all three merge first, and the same table renames the shorthand they became */
.t01b { flex-grow: 2; flex-shrink: 3; flex-basis: 4px }
/*! and one whose keywords it renamed too */
.t02 { align-items: flex-start; justify-content: space-around }
/*! a CSS-wide keyword is every property's, so it carries through the map */
.t03 { align-content: inherit }
/*! a value the renamed property cannot read gets no copy at all */
.t04 { align-self: safe center }
/*! the rename IE 10 spelled `-ms-flex-order`, never `-ms-order` */
.t05 { order: 2 }
/*! a prefixed spelling no target needs is dropped once its twin turns up, and
   a rename is stripped by name rather than by pulling a prefix off it */
.t06 { -webkit-user-select: none; user-select: none }

```

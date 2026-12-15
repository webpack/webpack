## tokenizes: tokens

```
comment[0,161|2,159|0,2]/* whitespace[161,162] delim[162,163] ident[163,168] whitespace[168,169] left-curly-bracket[169,170] whitespace[170,172] ident[172,179] colon[179,180] whitespace[180,181] ident[181,192] semicolon[192,193] whitespace[193,195] ident[195,213] colon[213,214] whitespace[214,215] ident[215,223] semicolon[223,224] whitespace[224,226] ident[226,240] colon[240,241] whitespace[241,242] ident[242,248] semicolon[248,249] whitespace[249,251] ident[251,269] colon[269,270] whitespace[270,271] number[271,272]integer semicolon[272,273] whitespace[273,275] ident[275,283] colon[283,284] whitespace[284,285] ident[285,291] semicolon[291,292] whitespace[292,293] right-curly-bracket[293,294] whitespace[294,295] delim[295,296] ident[296,300] whitespace[300,301] left-curly-bracket[301,302] whitespace[302,303] ident[303,310] colon[310,311] whitespace[311,312] ident[312,323] semicolon[323,324] whitespace[324,325] ident[325,341] colon[341,342] whitespace[342,343] ident[343,349] semicolon[349,350] whitespace[350,351] ident[351,366] colon[366,367] whitespace[367,368] ident[368,374] whitespace[374,375] right-curly-bracket[375,376] whitespace[376,377] delim[377,378] ident[378,387] whitespace[387,388] left-curly-bracket[388,389] whitespace[389,390] ident[390,397] colon[397,398] whitespace[398,399] ident[399,410] whitespace[410,411] delim[411,412] ident[412,421] semicolon[421,422] whitespace[422,423] ident[423,430] colon[430,431] whitespace[431,432] ident[432,436] semicolon[436,437] whitespace[437,438] ident[438,455] colon[455,456] whitespace[456,457] ident[457,463] semicolon[463,464] whitespace[464,465] ident[465,476] colon[476,477] whitespace[477,478] ident[478,484] whitespace[484,485] right-curly-bracket[485,486] whitespace[486,488] comment[488,610|490,608|488,490]/* whitespace[610,611] delim[611,612] ident[612,616] whitespace[616,617] left-curly-bracket[617,618] whitespace[618,619] ident[619,626] colon[626,627] whitespace[627,628] ident[628,639] semicolon[639,640] whitespace[640,641] ident[641,648] colon[648,649] whitespace[649,650] ident[650,654] semicolon[654,655] whitespace[655,656] ident[656,672] colon[672,673] whitespace[673,674] ident[674,680] semicolon[680,681] whitespace[681,682] ident[682,697] colon[697,698] whitespace[698,699] ident[699,705] whitespace[705,706] right-curly-bracket[706,707] whitespace[707,708] delim[708,709] ident[709,716] whitespace[716,717] left-curly-bracket[717,718] whitespace[718,719] ident[719,735] colon[735,736] whitespace[736,737] ident[737,743] semicolon[743,744] whitespace[744,745] ident[745,760] colon[760,761] whitespace[761,762] ident[762,768] whitespace[768,769] right-curly-bracket[769,770] whitespace[770,771] end=771
```

## parses: tree

```
Stylesheet[161,771]
  rules[0]: QualifiedRule[162,294] block[169,294]
    prelude[0]: Delim[162,163] value="."
    prelude[1]: Ident[163,168] value="clamp"
    prelude[2]: Whitespace[168,169] value=" "
    declarations[0]: Declaration[172,192] name="display" name[172,179] value[181,192]
      value: Ident[181,192] value="-webkit-box"
    declarations[1]: Declaration[195,223] name="-webkit-box-orient" name[195,213] value[215,223]
      value: Ident[215,223] value="vertical"
    declarations[2]: Declaration[226,248] name="flex-direction" name[226,240] value[242,248]
      value: Ident[242,248] value="column"
    declarations[3]: Declaration[251,272] name="-webkit-line-clamp" name[251,269] value[271,272]
      value: Number[271,272] value=2 integer value[271,272]
    declarations[4]: Declaration[275,291] name="overflow" name[275,283] value[285,291]
      value: Ident[285,291] value="hidden"
  rules[1]: QualifiedRule[295,376] block[301,376]
    prelude[0]: Delim[295,296] value="."
    prelude[1]: Ident[296,300] value="pack"
    prelude[2]: Whitespace[300,301] value=" "
    declarations[0]: Declaration[303,323] name="display" name[303,310] value[312,323]
      value: Ident[312,323] value="-webkit-box"
    declarations[1]: Declaration[325,349] name="-webkit-box-pack" name[325,341] value[343,349]
      value: Ident[343,349] value="center"
    declarations[2]: Declaration[351,375] name="justify-content" name[351,366] value[368,374]
      value: Ident[368,374] value="center"
  rules[2]: QualifiedRule[377,486] block[388,486]
    prelude[0]: Delim[377,378] value="."
    prelude[1]: Ident[378,387] value="important"
    prelude[2]: Whitespace[387,388] value=" "
    declarations[0]: Declaration[390,421] name="display" important name[390,397] value[399,410]
      value: Ident[399,410] value="-webkit-box"
    declarations[1]: Declaration[423,436] name="display" name[423,430] value[432,436]
      value: Ident[432,436] value="flex"
    declarations[2]: Declaration[438,463] name="-webkit-box-align" name[438,455] value[457,463]
      value: Ident[457,463] value="center"
    declarations[3]: Declaration[465,485] name="align-items" name[465,476] value[478,484]
      value: Ident[478,484] value="center"
  rules[3]: QualifiedRule[611,707] block[617,707]
    prelude[0]: Delim[611,612] value="."
    prelude[1]: Ident[612,616] value="flex"
    prelude[2]: Whitespace[616,617] value=" "
    declarations[0]: Declaration[619,639] name="display" name[619,626] value[628,639]
      value: Ident[628,639] value="-webkit-box"
    declarations[1]: Declaration[641,654] name="display" name[641,648] value[650,654]
      value: Ident[650,654] value="flex"
    declarations[2]: Declaration[656,680] name="-webkit-box-pack" name[656,672] value[674,680]
      value: Ident[674,680] value="center"
    declarations[3]: Declaration[682,706] name="justify-content" name[682,697] value[699,705]
      value: Ident[699,705] value="center"
  rules[4]: QualifiedRule[708,770] block[717,770]
    prelude[0]: Delim[708,709] value="."
    prelude[1]: Ident[709,716] value="utility"
    prelude[2]: Whitespace[716,717] value=" "
    declarations[0]: Declaration[719,743] name="-webkit-box-pack" name[719,735] value[737,743]
      value: Ident[737,743] value="center"
    declarations[1]: Declaration[745,769] name="justify-content" name[745,760] value[762,768]
      value: Ident[762,768] value="center"
```

## prints {"mode":"beautify"}: code

```
/* A box laid out by the 2009 flexbox draft reads that draft's properties, not
   the ones that replaced them, so a target needing no prefix still keeps them. */
.clamp {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  flex-direction: column;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.pack {
  display: -webkit-box;
  -webkit-box-pack: center;
  justify-content: center;
}
.important {
  display: -webkit-box !important;
  display: flex;
  -webkit-box-align: center;
  align-items: center;
}

/* Where a flex box wins, or nothing names the display, the standard one lays
   the box out and the prefixed one goes. */
.flex {
  display: -webkit-box;
  display: flex;
  -webkit-box-pack: center;
  justify-content: center;
}
.utility {
  -webkit-box-pack: center;
  justify-content: center;
}

```

## prints {"mode":"minify"}: code

```
.clamp{-webkit-line-clamp:2;-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;overflow:hidden}.pack{-webkit-box-pack:center;justify-content:center;display:-webkit-box}.important{-webkit-box-align:center;align-items:center;display:-webkit-box!important;display:flex}.flex{-webkit-box-pack:center;justify-content:center;display:-webkit-box;display:flex}.utility{-webkit-box-pack:center;justify-content:center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.clamp{-webkit-line-clamp:2;-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;overflow:hidden}.pack{-webkit-box-pack:center;justify-content:center;display:-webkit-box}.important{-webkit-box-align:center;align-items:center;display:-webkit-box!important;display:flex}.flex{justify-content:center;display:flex}.utility{justify-content:center}
```

## prints {"mode":"copy"}: code

```
/* A box laid out by the 2009 flexbox draft reads that draft's properties, not
   the ones that replaced them, so a target needing no prefix still keeps them. */
.clamp {
	display: -webkit-box;
	-webkit-box-orient: vertical;
	flex-direction: column;
	-webkit-line-clamp: 2;
	overflow: hidden;
}
.pack { display: -webkit-box; -webkit-box-pack: center; justify-content: center }
.important { display: -webkit-box !important; display: flex; -webkit-box-align: center; align-items: center }

/* Where a flex box wins, or nothing names the display, the standard one lays
   the box out and the prefixed one goes. */
.flex { display: -webkit-box; display: flex; -webkit-box-pack: center; justify-content: center }
.utility { -webkit-box-pack: center; justify-content: center }

```

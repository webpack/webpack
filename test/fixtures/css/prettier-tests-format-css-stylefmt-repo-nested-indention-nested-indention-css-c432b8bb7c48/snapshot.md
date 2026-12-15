## tokenizes: tokens

```
delim[0,1] ident[1,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,20] ident[20,27] colon[27,28] whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,39] ident[39,44] colon[44,45] whitespace[45,46] percentage[46,50|46,49]integer semicolon[50,51] whitespace[51,56] ident[56,62] colon[62,63] whitespace[63,64] number[64,65]integer semicolon[65,66] whitespace[66,71] ident[71,78] colon[78,79] whitespace[79,80] number[80,81]integer semicolon[81,82] whitespace[82,87] ident[87,101] colon[101,102] whitespace[102,103] ident[103,109] semicolon[109,110] whitespace[110,115] ident[115,126] colon[126,127] whitespace[127,128] ident[128,135] semicolon[135,136] whitespace[136,141] ident[141,156] colon[156,157] whitespace[157,158] ident[158,168] semicolon[168,169] whitespace[169,175] delim[175,176] ident[176,181] whitespace[181,186] left-curly-bracket[186,187] whitespace[187,196] ident[196,203] colon[203,204] whitespace[204,205] ident[205,209] semicolon[209,210] whitespace[210,219] ident[219,224] colon[224,225] whitespace[225,226] percentage[226,230|226,229]integer semicolon[230,231] whitespace[231,240] ident[240,246] colon[246,247] whitespace[247,248] number[248,249]integer semicolon[249,250] whitespace[250,259] ident[259,266] colon[266,267] whitespace[267,268] number[268,269]integer semicolon[269,270] whitespace[270,279] ident[279,293] colon[293,294] whitespace[294,295] ident[295,298] semicolon[298,299] whitespace[299,308] ident[308,319] colon[319,320] whitespace[320,321] ident[321,327] semicolon[327,328] whitespace[328,337] ident[337,352] colon[352,353] whitespace[353,354] ident[354,364] semicolon[364,365] whitespace[365,370] right-curly-bracket[370,371] whitespace[371,377] delim[377,378] ident[378,384] whitespace[384,389] left-curly-bracket[389,390] whitespace[390,399] ident[399,406] colon[406,407] whitespace[407,408] ident[408,413] semicolon[413,414] whitespace[414,423] ident[423,429] colon[429,430] whitespace[430,431] number[431,432]integer semicolon[432,433] whitespace[433,442] ident[442,452] colon[452,453] whitespace[453,454] hash[454,458|455,458]# semicolon[458,459] whitespace[459,469] delim[469,470] colon[470,471] ident[471,482] whitespace[482,491] left-curly-bracket[491,492] whitespace[492,505] ident[505,516] colon[516,517] whitespace[517,518] number[518,519]integer semicolon[519,520] whitespace[520,529] right-curly-bracket[529,530] whitespace[530,535] right-curly-bracket[535,536] whitespace[536,542] delim[542,543] ident[543,549] whitespace[549,554] left-curly-bracket[554,555] whitespace[555,564] ident[564,571] colon[571,572] whitespace[572,573] ident[573,578] semicolon[578,579] whitespace[579,588] ident[588,594] colon[594,595] whitespace[595,596] percentage[596,600|596,599]integer semicolon[600,601] whitespace[601,610] ident[610,615] colon[615,616] whitespace[616,617] percentage[617,621|617,620]integer semicolon[621,622] whitespace[622,627] right-curly-bracket[627,628] whitespace[628,634] delim[634,635] ident[635,642] whitespace[642,647] left-curly-bracket[647,648] whitespace[648,657] ident[657,662] colon[662,663] whitespace[663,664] percentage[664,668|664,667]integer semicolon[668,669] whitespace[669,678] ident[678,684] colon[684,685] whitespace[685,686] percentage[686,690|686,689]integer semicolon[690,691] whitespace[691,696] right-curly-bracket[696,697] whitespace[697,698] right-curly-bracket[698,699] whitespace[699,700] end=700
```

## parses: tree

```
Stylesheet[0,700]
  rules: QualifiedRule[0,699] block[14,699]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,13] value="y-photo-grid"
    prelude[2]: Whitespace[13,14] value="\n"
    declarations[0]: Declaration[20,33] name="display" name[20,27] value[29,33]
      value: Ident[29,33] value="flex"
    declarations[1]: Declaration[39,50] name="width" name[39,44] value[46,50]
      value: Percentage[46,50] value=100 integer value[46,49]
    declarations[2]: Declaration[56,65] name="margin" name[56,62] value[64,65]
      value: Number[64,65] value=0 integer value[64,65]
    declarations[3]: Declaration[71,81] name="padding" name[71,78] value[80,81]
      value: Number[80,81] value=0 integer value[80,81]
    declarations[4]: Declaration[87,109] name="flex-direction" name[87,101] value[103,109]
      value: Ident[103,109] value="column"
    declarations[5]: Declaration[115,135] name="align-items" name[115,126] value[128,135]
      value: Ident[128,135] value="stretch"
    declarations[6]: Declaration[141,168] name="justify-content" name[141,156] value[158,168]
      value: Ident[158,168] value="flex-start"
    rules[0]: QualifiedRule[175,371] block[186,371]
      prelude[0]: Delim[175,176] value="&"
      prelude[1]: Ident[176,181] value="__row"
      prelude[2]: Whitespace[181,186] value="\n    "
      declarations[0]: Declaration[196,209] name="display" name[196,203] value[205,209]
        value: Ident[205,209] value="flex"
      declarations[1]: Declaration[219,230] name="width" name[219,224] value[226,230]
        value: Percentage[226,230] value=100 integer value[226,229]
      declarations[2]: Declaration[240,249] name="margin" name[240,246] value[248,249]
        value: Number[248,249] value=0 integer value[248,249]
      declarations[3]: Declaration[259,269] name="padding" name[259,266] value[268,269]
        value: Number[268,269] value=0 integer value[268,269]
      declarations[4]: Declaration[279,298] name="flex-direction" name[279,293] value[295,298]
        value: Ident[295,298] value="row"
      declarations[5]: Declaration[308,327] name="align-items" name[308,319] value[321,327]
        value: Ident[321,327] value="center"
      declarations[6]: Declaration[337,364] name="justify-content" name[337,352] value[354,364]
        value: Ident[354,364] value="flex-start"
    rules[1]: QualifiedRule[377,536] block[389,536]
      prelude[0]: Delim[377,378] value="&"
      prelude[1]: Ident[378,384] value="__item"
      prelude[2]: Whitespace[384,389] value="\n    "
      declarations[0]: Declaration[399,413] name="display" name[399,406] value[408,413]
        value: Ident[408,413] value="block"
      declarations[1]: Declaration[423,432] name="margin" name[423,429] value[431,432]
        value: Number[431,432] value=0 integer value[431,432]
      declarations[2]: Declaration[442,458] name="background" name[442,452] value[454,458]
        value: Hash[454,458] value="eee" id name[455,458]
      rules: QualifiedRule[469,530] block[491,530]
        prelude[0]: Delim[469,470] value="&"
        prelude[1]: Colon[470,471] value=":"
        prelude[2]: Ident[471,482] value="first-child"
        prelude[3]: Whitespace[482,491] value="\n        "
        declarations: Declaration[505,519] name="margin-left" name[505,516] value[518,519]
          value: Number[518,519] value=0 integer value[518,519]
    rules[2]: QualifiedRule[542,628] block[554,628]
      prelude[0]: Delim[542,543] value="&"
      prelude[1]: Ident[543,549] value="__link"
      prelude[2]: Whitespace[549,554] value="\n    "
      declarations[0]: Declaration[564,578] name="display" name[564,571] value[573,578]
        value: Ident[573,578] value="block"
      declarations[1]: Declaration[588,600] name="height" name[588,594] value[596,600]
        value: Percentage[596,600] value=100 integer value[596,599]
      declarations[2]: Declaration[610,621] name="width" name[610,615] value[617,621]
        value: Percentage[617,621] value=100 integer value[617,620]
    rules[3]: QualifiedRule[634,697] block[647,697]
      prelude[0]: Delim[634,635] value="&"
      prelude[1]: Ident[635,642] value="__image"
      prelude[2]: Whitespace[642,647] value="\n    "
      declarations[0]: Declaration[657,668] name="width" name[657,662] value[664,668]
        value: Percentage[664,668] value=100 integer value[664,667]
      declarations[1]: Declaration[678,690] name="height" name[678,684] value[686,690]
        value: Percentage[686,690] value=100 integer value[686,689]
```

## prints {"mode":"beautify"}: code

```
.y-photo-grid {
  display: flex;
  width: 100%;
  margin: 0;
  padding: 0;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;

  &__row {
    display: flex;
    width: 100%;
    margin: 0;
    padding: 0;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
  }

  &__item {
    display: block;
    margin: 0;
    background: #eee;

    &:first-child {
      margin-left: 0;
    }
  }

  &__link {
    display: block;
    height: 100%;
    width: 100%;
  }

  &__image {
    width: 100%;
    height: 100%;
  }
}

```

## prints {"mode":"minify"}: code

```
.y-photo-grid{display:flex;width:100%;margin:0;padding:0;flex-direction:column;align-items:stretch;justify-content:flex-start;&__row{flex-direction:row;align-items:center;justify-content:flex-start;width:100%;margin:0;padding:0;display:flex}&__item{display:block;margin:0;background:#eee;&:first-child{margin-left:0}}&__link{height:100%;width:100%;display:block}&__image{width:100%;height:100%}}
```

## prints {"mode":"copy"}: code

```
.y-photo-grid
{
    display: flex;
    width: 100%;
    margin: 0;
    padding: 0;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;

    &__row
    {
        display: flex;
        width: 100%;
        margin: 0;
        padding: 0;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
    }

    &__item
    {
        display: block;
        margin: 0;
        background: #eee;

        &:first-child
        {
            margin-left: 0;
        }
    }

    &__link
    {
        display: block;
        height: 100%;
        width: 100%;
    }

    &__image
    {
        width: 100%;
        height: 100%;
    }
}

```

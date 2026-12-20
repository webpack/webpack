## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,30] ?[31,32] name[33,43] :[44,45] name[46,61] const[63,68] name[69,73] =[74,75] name[76,93] ?[94,95] {[96,97] name[98,102] :[102,103] string[104,110|105,109]="long" ,[110,111] name[112,118] :[118,119] string[120,126|121,125]="with" ,[126,127] name[128,132] :[132,133] string[134,138|135,137]="of" ,[138,139] name[140,145] }[146,147] :[148,149] name[150,160] const[162,167] name[168,172] =[173,174] name[175,192] ?[193,194] name[195,205] :[206,207] {[208,209] name[210,214] :[214,215] string[216,222|217,221]="long" ,[222,223] name[224,230] :[230,231] string[232,238|233,237]="with" ,[238,239] name[240,244] :[244,245] string[246,250|247,249]="of" ,[250,251] name[252,257] }[258,259] const[261,266] name[267,271] =[272,273] name[274,291] ?[292,293] {[294,295] name[296,300] :[300,301] string[302,356|303,355]="eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger" ,[356,357] name[358,364] :[364,365] string[366,372|367,371]="with" ,[372,373] name[374,378] :[378,379] string[380,384|381,383]="of" ,[384,385] name[386,391] }[392,393] :[394,395] name[396,406] const[408,413] name[414,418] =[419,420] name[421,438] ?[439,440] name[441,451] :[452,453] {[454,455] name[456,460] :[460,461] string[462,516|463,515]="eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger" ,[516,517] name[518,524] :[524,525] string[526,532|527,531]="with" ,[532,533] name[534,538] :[538,539] string[540,544|541,543]="of" ,[544,545] name[546,551] }[552,553] const[555,560] name[561,565] =[566,567] name[568,585] ?[586,587] {[588,589] name[590,594] :[594,595] string[596,602|597,601]="long" ,[602,603] name[604,610] :[610,611] string[612,618|613,617]="with" ,[618,619] name[620,624] :[624,625] string[626,630|627,629]="of" ,[630,631] name[632,637] }[638,639] :[640,641] {[642,643] name[644,648] :[648,649] string[650,704|651,703]="eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger" ,[704,705] name[706,712] :[712,713] string[714,720|715,719]="with" ,[720,721] name[722,726] :[726,727] string[728,732|729,731]="of" ,[732,733] name[734,739] }[740,741] end=742
```

## parses: tree

```
Program[0,742] sourceType="module"
  body[0]: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,61]
      id: Identifier[6,10] name="obj0"
      init: ConditionalExpression[13,61]
        test: Identifier[13,30] name="conditionIsTruthy"
        consequent: Identifier[33,43] name="shortThing"
        alternate: Identifier[46,61] name="otherShortThing"
  body[1]: VariableDeclaration[63,160] kind="const"
    declarations: VariableDeclarator[69,160]
      id: Identifier[69,73] name="obj1"
      init: ConditionalExpression[76,160]
        test: Identifier[76,93] name="conditionIsTruthy"
        consequent: ObjectExpression[96,147]
          properties[0]: Property[98,110] kind="init"
            key: Identifier[98,102] name="some"
            value: Literal[104,110] value="long" raw="'long'"
          properties[1]: Property[112,126] kind="init"
            key: Identifier[112,118] name="object"
            value: Literal[120,126] value="with" raw="'with'"
          properties[2]: Property[128,138] kind="init"
            key: Identifier[128,132] name="lots"
            value: Literal[134,138] value="of" raw="'of'"
          properties[3]: Property[140,145] shorthand kind="init"
            key: Identifier[140,145] name="stuff"
            value: Identifier[140,145] name="stuff"
        alternate: Identifier[150,160] name="shortThing"
  body[2]: VariableDeclaration[162,259] kind="const"
    declarations: VariableDeclarator[168,259]
      id: Identifier[168,172] name="obj2"
      init: ConditionalExpression[175,259]
        test: Identifier[175,192] name="conditionIsTruthy"
        consequent: Identifier[195,205] name="shortThing"
        alternate: ObjectExpression[208,259]
          properties[0]: Property[210,222] kind="init"
            key: Identifier[210,214] name="some"
            value: Literal[216,222] value="long" raw="'long'"
          properties[1]: Property[224,238] kind="init"
            key: Identifier[224,230] name="object"
            value: Literal[232,238] value="with" raw="'with'"
          properties[2]: Property[240,250] kind="init"
            key: Identifier[240,244] name="lots"
            value: Literal[246,250] value="of" raw="'of'"
          properties[3]: Property[252,257] shorthand kind="init"
            key: Identifier[252,257] name="stuff"
            value: Identifier[252,257] name="stuff"
  body[3]: VariableDeclaration[261,406] kind="const"
    declarations: VariableDeclarator[267,406]
      id: Identifier[267,271] name="obj3"
      init: ConditionalExpression[274,406]
        test: Identifier[274,291] name="conditionIsTruthy"
        consequent: ObjectExpression[294,393]
          properties[0]: Property[296,356] kind="init"
            key: Identifier[296,300] name="some"
            value: Literal[302,356] value="eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger" raw="'eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger'"
          properties[1]: Property[358,372] kind="init"
            key: Identifier[358,364] name="object"
            value: Literal[366,372] value="with" raw="'with'"
          properties[2]: Property[374,384] kind="init"
            key: Identifier[374,378] name="lots"
            value: Literal[380,384] value="of" raw="'of'"
          properties[3]: Property[386,391] shorthand kind="init"
            key: Identifier[386,391] name="stuff"
            value: Identifier[386,391] name="stuff"
        alternate: Identifier[396,406] name="shortThing"
  body[4]: VariableDeclaration[408,553] kind="const"
    declarations: VariableDeclarator[414,553]
      id: Identifier[414,418] name="obj4"
      init: ConditionalExpression[421,553]
        test: Identifier[421,438] name="conditionIsTruthy"
        consequent: Identifier[441,451] name="shortThing"
        alternate: ObjectExpression[454,553]
          properties[0]: Property[456,516] kind="init"
            key: Identifier[456,460] name="some"
            value: Literal[462,516] value="eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger" raw="'eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger'"
          properties[1]: Property[518,532] kind="init"
            key: Identifier[518,524] name="object"
            value: Literal[526,532] value="with" raw="'with'"
          properties[2]: Property[534,544] kind="init"
            key: Identifier[534,538] name="lots"
            value: Literal[540,544] value="of" raw="'of'"
          properties[3]: Property[546,551] shorthand kind="init"
            key: Identifier[546,551] name="stuff"
            value: Identifier[546,551] name="stuff"
  body[5]: VariableDeclaration[555,741] kind="const"
    declarations: VariableDeclarator[561,741]
      id: Identifier[561,565] name="obj5"
      init: ConditionalExpression[568,741]
        test: Identifier[568,585] name="conditionIsTruthy"
        consequent: ObjectExpression[588,639]
          properties[0]: Property[590,602] kind="init"
            key: Identifier[590,594] name="some"
            value: Literal[596,602] value="long" raw="'long'"
          properties[1]: Property[604,618] kind="init"
            key: Identifier[604,610] name="object"
            value: Literal[612,618] value="with" raw="'with'"
          properties[2]: Property[620,630] kind="init"
            key: Identifier[620,624] name="lots"
            value: Literal[626,630] value="of" raw="'of'"
          properties[3]: Property[632,637] shorthand kind="init"
            key: Identifier[632,637] name="stuff"
            value: Identifier[632,637] name="stuff"
        alternate: ObjectExpression[642,741]
          properties[0]: Property[644,704] kind="init"
            key: Identifier[644,648] name="some"
            value: Literal[650,704] value="eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger" raw="'eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger'"
          properties[1]: Property[706,720] kind="init"
            key: Identifier[706,712] name="object"
            value: Literal[714,720] value="with" raw="'with'"
          properties[2]: Property[722,732] kind="init"
            key: Identifier[722,726] name="lots"
            value: Literal[728,732] value="of" raw="'of'"
          properties[3]: Property[734,739] shorthand kind="init"
            key: Identifier[734,739] name="stuff"
            value: Identifier[734,739] name="stuff"
```

## prints {"mode":"beautify"}: code

```
const obj0 = conditionIsTruthy ? shortThing : otherShortThing;

const obj1 =
  conditionIsTruthy ? {
    some: "long",
    object: "with",
    lots: "of",
    stuff: stuff,
  } : shortThing;

const obj2 =
  conditionIsTruthy ? shortThing : {
    some: "long",
    object: "with",
    lots: "of",
    stuff: stuff,
  };

const obj3 =
  conditionIsTruthy ? {
    some: "eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger",
    object: "with",
    lots: "of",
    stuff: stuff,
  } : shortThing;

const obj4 =
  conditionIsTruthy ? shortThing : {
    some: "eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger",
    object: "with",
    lots: "of",
    stuff: stuff,
  };

const obj5 =
  conditionIsTruthy ? {
    some: "long",
    object: "with",
    lots: "of",
    stuff: stuff,
  } : {
    some: "eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger",
    object: "with",
    lots: "of",
    stuff: stuff,
  };
```

## prints {"mode":"minify"}: code

```
const obj0=conditionIsTruthy?shortThing:otherShortThing;const obj1=conditionIsTruthy?{some:"long",object:"with",lots:"of",stuff:stuff}:shortThing;const obj2=conditionIsTruthy?shortThing:{some:"long",object:"with",lots:"of",stuff:stuff};const obj3=conditionIsTruthy?{some:"eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger",object:"with",lots:"of",stuff:stuff}:shortThing;const obj4=conditionIsTruthy?shortThing:{some:"eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger",object:"with",lots:"of",stuff:stuff};const obj5=conditionIsTruthy?{some:"long",object:"with",lots:"of",stuff:stuff}:{some:"eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger",object:"with",lots:"of",stuff:stuff};
```

## prints {"mode":"copy"}: code

```
const obj0 = conditionIsTruthy ? shortThing : otherShortThing

const obj1 = conditionIsTruthy ? { some: 'long', object: 'with', lots: 'of', stuff } : shortThing

const obj2 = conditionIsTruthy ? shortThing : { some: 'long', object: 'with', lots: 'of', stuff }

const obj3 = conditionIsTruthy ? { some: 'eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger', object: 'with', lots: 'of', stuff } : shortThing

const obj4 = conditionIsTruthy ? shortThing : { some: 'eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger', object: 'with', lots: 'of', stuff }

const obj5 = conditionIsTruthy ? { some: 'long', object: 'with', lots: 'of', stuff } : { some: 'eeeeeeeeeeeeven looooooooooooooooooooooooooooooonger', object: 'with', lots: 'of', stuff }

```

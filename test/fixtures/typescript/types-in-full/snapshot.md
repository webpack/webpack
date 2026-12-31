## blanks: code

```
let a                             ;
let b                ;
let c                                                                                           ;
let d                                                            ;
let e                 ;
let f                         ;
let g                                                              ;
let h               ;
let i                                                     ;
let j                                ;
let k                                                 ;
let l                              ;
let m                             ;
let n              ;
let o                                                                                                                                                                               ;
let p                                                                          ;
let q               , r                   , s                ;
let t                         , u       ;
;                     
;                               
;                                          
;                            
;                                                         

```

## writes TypeScript's nodes: tree

```
Program[0,1177] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="let"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,34] name="a"
        typeAnnotation: TSTypeAnnotation[5,34]
          typeAnnotation: TSConstructorType[7,34] abstract
            typeParameters: TSTypeParameterDeclaration[20,23]
              params: TSTypeParameter[21,22]
                name: Identifier[21,22] name="T"
            params: Identifier[24,28] name="x"
              typeAnnotation: TSTypeAnnotation[25,28]
                typeAnnotation: TSTypeReference[27,28]
                  typeName: Identifier[27,28] name="T"
            returnType: TSTypeAnnotation[30,34]
              typeAnnotation: TSTypeReference[33,34]
                typeName: Identifier[33,34] name="T"
  body[1]: VariableDeclaration[36,58] kind="let"
    declarations: VariableDeclarator[40,57]
      id: Identifier[40,57] name="b"
        typeAnnotation: TSTypeAnnotation[41,57]
          typeAnnotation: TSConstructorType[43,57]
            returnType: TSTypeAnnotation[50,57]
              typeAnnotation: TSVoidKeyword[53,57]
  body[2]: VariableDeclaration[59,156] kind="let"
    declarations: VariableDeclarator[63,155]
      id: Identifier[63,155] name="c"
        typeAnnotation: TSTypeAnnotation[64,155]
          typeAnnotation: TSFunctionType[66,155]
            params[0]: Identifier[67,79] name="this"
              typeAnnotation: TSTypeAnnotation[71,79]
                typeAnnotation: TSTypeReference[73,79]
                  typeName: Identifier[73,79] name="Window"
            params[1]: ObjectPattern[81,96]
              properties[0]: Property[83,84] shorthand kind="init"
                key: Identifier[83,84] name="x"
                value: Identifier[83,84] name="x"
              properties[1]: Property[86,87] shorthand kind="init"
                key: Identifier[86,87] name="y"
                value: Identifier[86,87] name="y"
              typeAnnotation: TSTypeAnnotation[89,96]
                typeAnnotation: TSTypeReference[91,96]
                  typeName: Identifier[91,96] name="Point"
            params[2]: ArrayPattern[98,112] optional
              elements: Identifier[99,100] name="z"
              typeAnnotation: TSTypeAnnotation[102,112]
                typeAnnotation: TSArrayType[104,112]
                  elementType: TSNumberKeyword[104,110]
            params[3]: RestElement[114,131]
              argument: Identifier[117,121] name="rest"
              typeAnnotation: TSTypeAnnotation[121,131]
                typeAnnotation: TSArrayType[123,131]
                  elementType: TSStringKeyword[123,129]
            returnType: TSTypeAnnotation[133,155]
              typeAnnotation: TSTypePredicate[136,155] asserts
                parameterName: Identifier[144,145] name="x"
                typeAnnotation: TSTypeAnnotation[149,155]
                  typeAnnotation: TSStringKeyword[149,155]
  body[3]: VariableDeclaration[157,223] kind="let"
    declarations: VariableDeclarator[161,222]
      id: Identifier[161,222] name="d"
        typeAnnotation: TSTypeAnnotation[162,222]
          typeAnnotation: TSTypeQuery[164,222]
            exprName: TSImportType[171,222]
              source: Literal[178,181] value="a" raw="\"a\""
              options: ObjectExpression[183,209]
                properties: Property[185,207] kind="init"
                  key: Identifier[185,189] name="with"
                  value: ObjectExpression[191,207]
                    properties: Property[193,205] kind="init"
                      key: Identifier[193,197] name="type"
                      value: Literal[199,205] value="json" raw="\"json\""
              qualifier: TSQualifiedName[211,214]
                left: Identifier[211,212] name="b"
                right: Identifier[213,214] name="c"
              typeArguments: TSTypeParameterInstantiation[214,222]
                params: TSStringKeyword[215,221]
  body[4]: VariableDeclaration[224,247] kind="let"
    declarations: VariableDeclarator[228,246]
      id: Identifier[228,246] name="e"
        typeAnnotation: TSTypeAnnotation[229,246]
          typeAnnotation: TSTypeQuery[231,246]
            exprName: TSQualifiedName[238,246]
              left: ThisExpression[238,242]
              right: Identifier[243,246] name="key"
  body[5]: VariableDeclaration[248,279] kind="let"
    declarations: VariableDeclarator[252,278]
      id: Identifier[252,278] name="f"
        typeAnnotation: TSTypeAnnotation[253,278]
          typeAnnotation: TSArrayType[255,278]
            elementType: TSIndexedAccessType[255,276]
              objectType: TSImportType[255,271]
                source: Literal[262,265] value="a" raw="\"a\""
                qualifier: Identifier[267,268] name="B"
                typeArguments: TSTypeParameterInstantiation[268,271]
                  params: TSTypeReference[269,270]
                    typeName: Identifier[269,270] name="C"
              indexType: TSLiteralType[272,275]
                literal: Literal[272,275] value="d" raw="\"d\""
  body[6]: VariableDeclaration[280,348] kind="let"
    declarations: VariableDeclarator[284,347]
      id: Identifier[284,347] name="g"
        typeAnnotation: TSTypeAnnotation[285,347]
          typeAnnotation: TSUnionType[287,347]
            types[0]: TSLiteralType[289,292]
              literal: Literal[289,292] value="a" raw="\"a\""
            types[1]: TSLiteralType[295,297]
              literal: UnaryExpression[295,297] prefix operator="-"
                argument: Literal[296,297] value=1 raw="1"
            types[2]: TSLiteralType[300,302]
              literal: Literal[300,302] value=2n raw="2n"
            types[3]: TSLiteralType[305,309]
              literal: Literal[305,309] value=true raw="true"
            types[4]: TSNullKeyword[312,316]
            types[5]: TSLiteralType[319,322]
              literal: TemplateLiteral[319,322]
                quasis: TemplateElement[320,321] value={"raw":"b","cooked":"b"} tail
            types[6]: TSTemplateLiteralType[325,347]
              quasis[0]: TemplateElement[326,327] value={"raw":"c","cooked":"c"}
              quasis[1]: TemplateElement[336,337] value={"raw":"d","cooked":"d"}
              quasis[2]: TemplateElement[346,346] value={"raw":"","cooked":""} tail
              types[0]: TSStringKeyword[329,335]
              types[1]: TSNumberKeyword[339,345]
  body[7]: VariableDeclaration[349,370] kind="let"
    declarations: VariableDeclarator[353,369]
      id: Identifier[353,369] name="h"
        typeAnnotation: TSTypeAnnotation[354,369]
          typeAnnotation: TSIntersectionType[356,369]
            types[0]: TSTypeReference[358,359]
              typeName: Identifier[358,359] name="A"
            types[1]: TSUnionType[363,368]
              types[0]: TSTypeReference[363,364]
                typeName: Identifier[363,364] name="B"
              types[1]: TSTypeReference[367,368]
                typeName: Identifier[367,368] name="C"
  body[8]: VariableDeclaration[371,430] kind="let"
    declarations: VariableDeclarator[375,429]
      id: Identifier[375,429] name="i"
        typeAnnotation: TSTypeAnnotation[376,429]
          typeAnnotation: TSTupleType[378,429]
            elementTypes[0]: TSNamedTupleMember[379,392]
              label: Identifier[379,384] name="first"
              elementType: TSStringKeyword[386,392]
            elementTypes[1]: TSNamedTupleMember[394,409] optional
              label: Identifier[394,400] name="second"
              elementType: TSNumberKeyword[403,409]
            elementTypes[2]: TSRestType[411,428]
              typeAnnotation: TSNamedTupleMember[414,428]
                label: Identifier[414,418] name="rest"
                elementType: TSArrayType[420,428]
                  elementType: TSStringKeyword[420,426]
  body[9]: VariableDeclaration[431,469] kind="let"
    declarations: VariableDeclarator[435,468]
      id: Identifier[435,468] name="j"
        typeAnnotation: TSTypeAnnotation[436,468]
          typeAnnotation: TSTupleType[438,468]
            elementTypes[0]: TSStringKeyword[439,445]
            elementTypes[1]: TSOptionalType[447,454]
              typeAnnotation: TSNumberKeyword[447,453]
            elementTypes[2]: TSRestType[456,467]
              typeAnnotation: TSArrayType[459,467]
                elementType: TSStringKeyword[459,465]
  body[10]: VariableDeclaration[470,525] kind="let"
    declarations: VariableDeclarator[474,524]
      id: Identifier[474,524] name="k"
        typeAnnotation: TSTypeAnnotation[475,524]
          typeAnnotation: TSMappedType[477,524] readonly=true optional=true
            key: Identifier[489,490] name="K"
            constraint: TSTypeOperator[494,501] operator="keyof"
              typeAnnotation: TSTypeReference[500,501]
                typeName: Identifier[500,501] name="T"
            nameType: TSTemplateLiteralType[505,514]
              quasis[0]: TemplateElement[506,509] value={"raw":"get","cooked":"get"}
              quasis[1]: TemplateElement[513,513] value={"raw":"","cooked":""} tail
              types: TSTypeReference[511,512]
                typeName: Identifier[511,512] name="K"
            typeAnnotation: TSIndexedAccessType[518,522]
              objectType: TSTypeReference[518,519]
                typeName: Identifier[518,519] name="T"
              indexType: TSTypeReference[520,521]
                typeName: Identifier[520,521] name="K"
  body[11]: VariableDeclaration[526,562] kind="let"
    declarations: VariableDeclarator[530,561]
      id: Identifier[530,561] name="l"
        typeAnnotation: TSTypeAnnotation[531,561]
          typeAnnotation: TSMappedType[533,561] readonly="-" optional="-"
            key: Identifier[546,547] name="K"
            constraint: TSTypeReference[551,552]
              typeName: Identifier[551,552] name="T"
            typeAnnotation: TSTypeReference[557,558]
              typeName: Identifier[557,558] name="U"
  body[12]: VariableDeclaration[563,598] kind="let"
    declarations: VariableDeclarator[567,597]
      id: Identifier[567,597] name="m"
        typeAnnotation: TSTypeAnnotation[568,597]
          typeAnnotation: TSMappedType[570,597] readonly="+" optional="+"
            key: Identifier[583,584] name="K"
            constraint: TSTypeReference[588,589]
              typeName: Identifier[588,589] name="T"
            typeAnnotation: TSTypeReference[594,595]
              typeName: Identifier[594,595] name="U"
  body[13]: VariableDeclaration[599,619] kind="let"
    declarations: VariableDeclarator[603,618]
      id: Identifier[603,618] name="n"
        typeAnnotation: TSTypeAnnotation[604,618]
          typeAnnotation: TSMappedType[606,618]
            key: Identifier[609,610] name="K"
            constraint: TSTypeReference[614,615]
              typeName: Identifier[614,615] name="T"
  body[14]: VariableDeclaration[620,801] kind="let"
    declarations: VariableDeclarator[624,800]
      id: Identifier[624,800] name="o"
        typeAnnotation: TSTypeAnnotation[625,800]
          typeAnnotation: TSTypeLiteral[627,800]
            members[0]: TSCallSignatureDeclaration[629,636]
              params: Identifier[630,631] name="x"
              returnType: TSTypeAnnotation[632,635]
                typeAnnotation: TSTypeReference[634,635]
                  typeName: Identifier[634,635] name="y"
            members[1]: TSConstructSignatureDeclaration[637,648]
              params: Identifier[642,643] name="x"
              returnType: TSTypeAnnotation[644,647]
                typeAnnotation: TSTypeReference[646,647]
                  typeName: Identifier[646,647] name="y"
            members[2]: TSCallSignatureDeclaration[649,662]
              typeParameters: TSTypeParameterDeclaration[649,652]
                params: TSTypeParameter[650,651]
                  name: Identifier[650,651] name="T"
              params: Identifier[653,657] name="x"
                typeAnnotation: TSTypeAnnotation[654,657]
                  typeAnnotation: TSTypeReference[656,657]
                    typeName: Identifier[656,657] name="T"
              returnType: TSTypeAnnotation[658,661]
                typeAnnotation: TSTypeReference[660,661]
                  typeName: Identifier[660,661] name="T"
            members[3]: TSConstructSignatureDeclaration[663,680]
              typeParameters: TSTypeParameterDeclaration[667,670]
                params: TSTypeParameter[668,669]
                  name: Identifier[668,669] name="T"
              params: Identifier[671,675] name="x"
                typeAnnotation: TSTypeAnnotation[672,675]
                  typeAnnotation: TSTypeReference[674,675]
                    typeName: Identifier[674,675] name="T"
              returnType: TSTypeAnnotation[676,679]
                typeAnnotation: TSTypeReference[678,679]
                  typeName: Identifier[678,679] name="T"
            members[4]: TSMethodSignature[681,692] kind="get"
              key: Identifier[685,686] name="a"
              returnType: TSTypeAnnotation[688,691]
                typeAnnotation: TSTypeReference[690,691]
                  typeName: Identifier[690,691] name="T"
            members[5]: TSMethodSignature[693,705] kind="set"
              key: Identifier[697,698] name="a"
              params: Identifier[699,703] name="v"
                typeAnnotation: TSTypeAnnotation[700,703]
                  typeAnnotation: TSTypeReference[702,703]
                    typeName: Identifier[702,703] name="T"
            members[6]: TSPropertySignature[706,721] optional readonly
              key: Identifier[715,716] name="b"
              typeAnnotation: TSTypeAnnotation[717,720]
                typeAnnotation: TSTypeReference[719,720]
                  typeName: Identifier[719,720] name="T"
            members[7]: TSPropertySignature[722,731]
              key: Identifier[722,730] name="readonly"
            members[8]: TSIndexSignature[732,749]
              parameters: Identifier[733,744] name="key"
                typeAnnotation: TSTypeAnnotation[736,744]
                  typeAnnotation: TSStringKeyword[738,744]
              typeAnnotation: TSTypeAnnotation[745,748]
                typeAnnotation: TSTypeReference[747,748]
                  typeName: Identifier[747,748] name="T"
            members[9]: TSMethodSignature[750,761] optional kind="method"
              key: Identifier[750,751] name="c"
              typeParameters: TSTypeParameterDeclaration[752,755]
                params: TSTypeParameter[753,754]
                  name: Identifier[753,754] name="T"
              returnType: TSTypeAnnotation[757,760]
                typeAnnotation: TSTypeReference[759,760]
                  typeName: Identifier[759,760] name="T"
            members[10]: TSMethodSignature[762,785] computed kind="method"
              key: MemberExpression[763,778]
                object: Identifier[763,769] name="Symbol"
                property: Identifier[770,778] name="iterator"
              returnType: TSTypeAnnotation[781,784]
                typeAnnotation: TSTypeReference[783,784]
                  typeName: Identifier[783,784] name="T"
            members[11]: TSPropertySignature[786,793]
              key: Literal[786,789] value="d" raw="\"d\""
              typeAnnotation: TSTypeAnnotation[789,792]
                typeAnnotation: TSTypeReference[791,792]
                  typeName: Identifier[791,792] name="T"
            members[12]: TSPropertySignature[794,798]
              key: Literal[794,795] value=1 raw="1"
              typeAnnotation: TSTypeAnnotation[795,798]
                typeAnnotation: TSTypeReference[797,798]
                  typeName: Identifier[797,798] name="T"
  body[15]: VariableDeclaration[802,882] kind="let"
    declarations: VariableDeclarator[806,881]
      id: Identifier[806,881] name="p"
        typeAnnotation: TSTypeAnnotation[807,881]
          typeAnnotation: TSConditionalType[809,881]
            checkType: TSTypeReference[809,810]
              typeName: Identifier[809,810] name="T"
            extendsType: TSArrayType[819,845]
              elementType: TSInferType[820,842]
                typeParameter: TSTypeParameter[826,842]
                  name: Identifier[826,827] name="U"
                  constraint: TSStringKeyword[836,842]
            trueType: TSTypeReference[848,849]
              typeName: Identifier[848,849] name="U"
            falseType: TSConditionalType[852,881]
              checkType: TSTypeReference[852,853]
                typeName: Identifier[852,853] name="T"
              extendsType: TSInferType[862,869]
                typeParameter: TSTypeParameter[868,869]
                  name: Identifier[868,869] name="V"
              trueType: TSTypeReference[872,873]
                typeName: Identifier[872,873] name="V"
              falseType: TSNeverKeyword[876,881]
  body[16]: VariableDeclaration[883,945] kind="let"
    declarations[0]: VariableDeclarator[887,903]
      id: Identifier[887,903] name="q"
        typeAnnotation: TSTypeAnnotation[888,903]
          typeAnnotation: TSTypeOperator[890,903] operator="unique"
            typeAnnotation: TSSymbolKeyword[897,903]
    declarations[1]: VariableDeclarator[905,925]
      id: Identifier[905,925] name="r"
        typeAnnotation: TSTypeAnnotation[906,925]
          typeAnnotation: TSTypeOperator[908,925] operator="readonly"
            typeAnnotation: TSArrayType[917,925]
              elementType: TSStringKeyword[917,923]
    declarations[2]: VariableDeclarator[927,944]
      id: Identifier[927,944] name="s"
        typeAnnotation: TSTypeAnnotation[928,944]
          typeAnnotation: TSTypeOperator[930,944] operator="keyof"
            typeAnnotation: TSTypeQuery[936,944]
              exprName: Identifier[943,944] name="a"
  body[17]: VariableDeclaration[946,987] kind="let"
    declarations[0]: VariableDeclarator[950,976]
      id: Identifier[950,976] name="t"
        typeAnnotation: TSTypeAnnotation[951,976]
          typeAnnotation: TSFunctionType[953,976]
            params: Identifier[954,960] name="x"
              typeAnnotation: TSTypeAnnotation[955,960]
                typeAnnotation: TSAnyKeyword[957,960]
            returnType: TSTypeAnnotation[962,976]
              typeAnnotation: TSTypePredicate[965,976]
                parameterName: Identifier[965,966] name="x"
                typeAnnotation: TSTypeAnnotation[970,976]
                  typeAnnotation: TSStringKeyword[970,976]
    declarations[1]: VariableDeclarator[978,986]
      id: Identifier[978,986] name="u"
        typeAnnotation: TSTypeAnnotation[979,986]
          typeAnnotation: TSTypeReference[981,986]
            typeName: TSQualifiedName[981,986]
              left: Identifier[981,984] name="any"
              right: Identifier[985,986] name="b"
  body[18]: TSTypeAliasDeclaration[988,1010]
    id: Identifier[993,997] name="Name"
    typeAnnotation: TSIntrinsicKeyword[1000,1009]
  body[19]: TSTypeAliasDeclaration[1011,1043]
    id: Identifier[1016,1025] name="Intrinsic"
    typeAnnotation: TSTypeReference[1028,1042]
      typeName: TSQualifiedName[1028,1042]
        left: Identifier[1028,1037] name="intrinsic"
        right: Identifier[1038,1042] name="name"
  body[20]: TSDeclareFunction[1044,1087]
    id: Identifier[1053,1063] name="assertThis"
    params: Identifier[1064,1071] name="this"
      typeAnnotation: TSTypeAnnotation[1068,1071]
        typeAnnotation: TSTypeReference[1070,1071]
          typeName: Identifier[1070,1071] name="T"
    returnType: TSTypeAnnotation[1072,1086]
      typeAnnotation: TSTypePredicate[1074,1086] asserts
        parameterName: TSThisType[1082,1086]
  body[21]: TSDeclareFunction[1088,1117]
    id: Identifier[1097,1103] name="isThis"
    returnType: TSTypeAnnotation[1105,1116]
      typeAnnotation: TSTypePredicate[1107,1116]
        parameterName: TSThisType[1107,1111]
        typeAnnotation: TSTypeAnnotation[1115,1116]
          typeAnnotation: TSTypeReference[1115,1116]
            typeName: Identifier[1115,1116] name="T"
  body[22]: TSInterfaceDeclaration[1118,1176]
    id: Identifier[1128,1132] name="Call"
    typeParameters: TSTypeParameterDeclaration[1132,1155]
      params[0]: TSTypeParameter[1133,1137] in
        name: Identifier[1136,1137] name="T"
      params[1]: TSTypeParameter[1139,1144] out
        name: Identifier[1143,1144] name="U"
      params[2]: TSTypeParameter[1146,1154] in out
        name: Identifier[1153,1154] name="V"
    extends[0]: TSInterfaceHeritage[1164,1170]
      expression: MemberExpression[1164,1167]
        object: Identifier[1164,1165] name="A"
        property: Identifier[1166,1167] name="B"
      typeArguments: TSTypeParameterInstantiation[1167,1170]
        params: TSTypeReference[1168,1169]
          typeName: Identifier[1168,1169] name="T"
    extends[1]: TSInterfaceHeritage[1172,1173]
      expression: Identifier[1172,1173] name="C"
    body: TSInterfaceBody[1174,1176]
```

## tokenizes: tokens

```
name[0,3] name[4,5] ;[34,35] name[36,39] name[40,41] ;[57,58] name[59,62] name[63,64] ;[155,156] name[157,160] name[161,162] ;[222,223] name[224,227] name[228,229] ;[246,247] name[248,251] name[252,253] ;[278,279] name[280,283] name[284,285] ;[347,348] name[349,352] name[353,354] ;[369,370] name[371,374] name[375,376] ;[429,430] name[431,434] name[435,436] ;[468,469] name[470,473] name[474,475] ;[524,525] name[526,529] name[530,531] ;[561,562] name[563,566] name[567,568] ;[597,598] name[599,602] name[603,604] ;[618,619] name[620,623] name[624,625] ;[800,801] name[802,805] name[806,807] ;[881,882] name[883,886] name[887,888] ,[903,904] name[905,906] ,[925,926] name[927,928] ;[944,945] name[946,949] name[950,951] ,[976,977] name[978,979] ;[986,987] ;[988,989] ;[1011,1012] ;[1044,1045] ;[1088,1089] ;[1118,1119] end=1177
```

## parses: tree

```
Program[0,1177] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[36,58] kind="let"
    declarations: VariableDeclarator[40,41]
      id: Identifier[40,41] name="b"
  body[2]: VariableDeclaration[59,156] kind="let"
    declarations: VariableDeclarator[63,64]
      id: Identifier[63,64] name="c"
  body[3]: VariableDeclaration[157,223] kind="let"
    declarations: VariableDeclarator[161,162]
      id: Identifier[161,162] name="d"
  body[4]: VariableDeclaration[224,247] kind="let"
    declarations: VariableDeclarator[228,229]
      id: Identifier[228,229] name="e"
  body[5]: VariableDeclaration[248,279] kind="let"
    declarations: VariableDeclarator[252,253]
      id: Identifier[252,253] name="f"
  body[6]: VariableDeclaration[280,348] kind="let"
    declarations: VariableDeclarator[284,285]
      id: Identifier[284,285] name="g"
  body[7]: VariableDeclaration[349,370] kind="let"
    declarations: VariableDeclarator[353,354]
      id: Identifier[353,354] name="h"
  body[8]: VariableDeclaration[371,430] kind="let"
    declarations: VariableDeclarator[375,376]
      id: Identifier[375,376] name="i"
  body[9]: VariableDeclaration[431,469] kind="let"
    declarations: VariableDeclarator[435,436]
      id: Identifier[435,436] name="j"
  body[10]: VariableDeclaration[470,525] kind="let"
    declarations: VariableDeclarator[474,475]
      id: Identifier[474,475] name="k"
  body[11]: VariableDeclaration[526,562] kind="let"
    declarations: VariableDeclarator[530,531]
      id: Identifier[530,531] name="l"
  body[12]: VariableDeclaration[563,598] kind="let"
    declarations: VariableDeclarator[567,568]
      id: Identifier[567,568] name="m"
  body[13]: VariableDeclaration[599,619] kind="let"
    declarations: VariableDeclarator[603,604]
      id: Identifier[603,604] name="n"
  body[14]: VariableDeclaration[620,801] kind="let"
    declarations: VariableDeclarator[624,625]
      id: Identifier[624,625] name="o"
  body[15]: VariableDeclaration[802,882] kind="let"
    declarations: VariableDeclarator[806,807]
      id: Identifier[806,807] name="p"
  body[16]: VariableDeclaration[883,945] kind="let"
    declarations[0]: VariableDeclarator[887,888]
      id: Identifier[887,888] name="q"
    declarations[1]: VariableDeclarator[905,906]
      id: Identifier[905,906] name="r"
    declarations[2]: VariableDeclarator[927,928]
      id: Identifier[927,928] name="s"
  body[17]: VariableDeclaration[946,987] kind="let"
    declarations[0]: VariableDeclarator[950,951]
      id: Identifier[950,951] name="t"
    declarations[1]: VariableDeclarator[978,979]
      id: Identifier[978,979] name="u"
```

## prints {"mode":"beautify"}: code

```
let a;
let b;
let c;
let d;
let e;
let f;
let g;
let h;
let i;
let j;
let k;
let l;
let m;
let n;
let o;
let p;
let q, r, s;
let t, u;
```

## prints {"mode":"minify"}: code

```
let a;let b;let c;let d;let e;let f;let g;let h;let i;let j;let k;let l;let m;let n;let o;let p;let q,r,s;let t,u;
```

## prints {"mode":"copy"}: code

```
let a                             ;
let b                ;
let c                                                                                           ;
let d                                                            ;
let e                 ;
let f                         ;
let g                                                              ;
let h               ;
let i                                                     ;
let j                                ;
let k                                                 ;
let l                              ;
let m                             ;
let n              ;
let o                                                                                                                                                                               ;
let p                                                                          ;
let q               , r                   , s                ;
let t                         , u       ;
;                     
;                               
;                                          
;                            
;                                                         

```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a: abstract new <T>(x: T) => T;
let b: new () => void;
let c: (
  this: Window,
  { x, y }: Point,
  [z]?: number[],
  ...rest: string[]
) => asserts x is string;
let d: typeof import("a", { with: { type: "json" } }).b.c<string>;
let e: typeof this.key;
let f: import("a").B<C>["d"][];
let g: "a" | -1 | 2n | true | null | `b` | `c${string}d${number}`;
let h: A & (B | C);
let i: [first: string, second?: number, ...rest: string[]];
let j: [string, number?, ...string[]];
let k: { readonly [K in keyof T as `get${K}`]?: T[K] };
let l: { -readonly [K in T]-?: U };
let m: { +readonly [K in T]+?: U };
let n: { [K in T] };
let o: {
  (x): y;
  new (x): y;
  <T>(x: T): T;
  new <T>(x: T): T;
  get a(): T;
  set a(v: T);
  readonly b?: T;
  readonly;
  [key: string]: T;
  c?<T>(): T;
  [Symbol.iterator](): T;
  d: T;
  1: T;
};
let p: T extends (infer U extends string)[] ? U : T extends infer V ? V : never;
let q: unique symbol, r: readonly string[], s: keyof typeof a;
let t: (x: any) => x is string, u: any.b;
type Name = intrinsic;
type Intrinsic = intrinsic.name;
function assertThis(this: T): asserts this;
function isThis(): this is T;
interface Call<in T, out U, in out V> extends A.B<T>, C {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a:abstract new<T>(x:T)=>T;let b:new()=>void;let c:(this:Window,{x,y}:Point,[z]?:number[],...rest:string[])=>asserts x is string;let d:typeof import("a",{with:{type:"json"}}).b.c<string>;let e:typeof this.key;let f:import("a").B<C>["d"][];let g:"a"|-1|2n|true|null|`b`|`c${string}d${number}`;let h:A&(B|C);let i:[first:string,second?:number,...rest:string[]];let j:[string,number?,...string[]];let k:{readonly[K in keyof T as`get${K}`]?:T[K]};let l:{-readonly[K in T]-?:U};let m:{+readonly[K in T]+?:U};let n:{[K in T]};let o:{(x):y;new(x):y;<T>(x:T):T;new<T>(x:T):T;get a():T;set a(v:T);readonly b?:T;readonly;[key:string]:T;c?<T>():T;[Symbol.iterator]():T;d:T;1:T};let p:T extends(infer U extends string)[]?U:T extends infer V?V:never;let q:unique symbol,r:readonly string[],s:keyof typeof a;let t:(x:any)=>x is string,u:any.b;type Name=intrinsic;type Intrinsic=intrinsic.name;function assertThis(this:T):asserts this;function isThis():this is T;interface Call<in T,out U,in out V>extends A.B<T>,C{}
```

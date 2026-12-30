## blanks: code

```
;           
;            
;             
;               
;             
;                
;               
;                    
;                  
;               
;                
;                    
;                                 
;                  
;                       
;                                
;                       
;                        
;                              
;                      
;                                                 
;                          
;                          
;                        
;         
         
   
               
  
;                      
;               
;                    
;           
;            
;               
;                      
;                   
;                    
;                          
;                    
;                                            
;                           
;         
    
    
      
;              
;                                        
;                  
;                     

```

## writes TypeScript's nodes: tree

```
Program[0,1034] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,12]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSTupleType[9,11]
  body[1]: TSTypeAliasDeclaration[13,26]
    id: Identifier[18,19] name="A"
    typeAnnotation: TSTupleType[22,25]
      elementTypes: TSTypeReference[23,24]
        typeName: Identifier[23,24] name="a"
  body[2]: TSTypeAliasDeclaration[27,41]
    id: Identifier[32,33] name="A"
    typeAnnotation: TSTupleType[36,40]
      elementTypes: TSTypeReference[37,38]
        typeName: Identifier[37,38] name="a"
  body[3]: TSTypeAliasDeclaration[42,58]
    id: Identifier[47,48] name="A"
    typeAnnotation: TSTupleType[51,57]
      elementTypes[0]: TSTypeReference[52,53]
        typeName: Identifier[52,53] name="a"
      elementTypes[1]: TSTypeReference[55,56]
        typeName: Identifier[55,56] name="b"
  body[4]: TSTypeAliasDeclaration[59,73]
    id: Identifier[64,65] name="A"
    typeAnnotation: TSTupleType[68,72]
      elementTypes: TSOptionalType[69,71]
        typeAnnotation: TSTypeReference[69,70]
          typeName: Identifier[69,70] name="a"
  body[5]: TSTypeAliasDeclaration[74,91]
    id: Identifier[79,80] name="A"
    typeAnnotation: TSTupleType[83,90]
      elementTypes[0]: TSTypeReference[84,85]
        typeName: Identifier[84,85] name="a"
      elementTypes[1]: TSOptionalType[87,89]
        typeAnnotation: TSTypeReference[87,88]
          typeName: Identifier[87,88] name="b"
  body[6]: TSTypeAliasDeclaration[92,108]
    id: Identifier[97,98] name="A"
    typeAnnotation: TSTupleType[101,107]
      elementTypes: TSRestType[102,106]
        typeAnnotation: TSTypeReference[105,106]
          typeName: Identifier[105,106] name="a"
  body[7]: TSTypeAliasDeclaration[109,130]
    id: Identifier[114,115] name="A"
    typeAnnotation: TSTupleType[118,129]
      elementTypes[0]: TSTypeReference[119,120]
        typeName: Identifier[119,120] name="a"
      elementTypes[1]: TSRestType[122,128]
        typeAnnotation: TSArrayType[125,128]
          elementType: TSTypeReference[125,126]
            typeName: Identifier[125,126] name="b"
  body[8]: TSTypeAliasDeclaration[131,150]
    id: Identifier[136,137] name="A"
    typeAnnotation: TSTupleType[140,149]
      elementTypes[0]: TSRestType[141,145]
        typeAnnotation: TSTypeReference[144,145]
          typeName: Identifier[144,145] name="a"
      elementTypes[1]: TSTypeReference[147,148]
        typeName: Identifier[147,148] name="b"
  body[9]: TSTypeAliasDeclaration[151,167]
    id: Identifier[156,157] name="A"
    typeAnnotation: TSTupleType[160,166]
      elementTypes: TSNamedTupleMember[161,165]
        label: Identifier[161,162] name="a"
        elementType: TSTypeReference[164,165]
          typeName: Identifier[164,165] name="b"
  body[10]: TSTypeAliasDeclaration[168,185]
    id: Identifier[173,174] name="A"
    typeAnnotation: TSTupleType[177,184]
      elementTypes: TSNamedTupleMember[178,183] optional
        label: Identifier[178,179] name="a"
        elementType: TSTypeReference[182,183]
          typeName: Identifier[182,183] name="b"
  body[11]: TSTypeAliasDeclaration[186,207]
    id: Identifier[191,192] name="A"
    typeAnnotation: TSTupleType[195,206]
      elementTypes: TSRestType[196,205]
        typeAnnotation: TSNamedTupleMember[199,205]
          label: Identifier[199,200] name="a"
          elementType: TSArrayType[202,205]
            elementType: TSTypeReference[202,203]
              typeName: Identifier[202,203] name="b"
  body[12]: TSTypeAliasDeclaration[208,242]
    id: Identifier[213,214] name="A"
    typeAnnotation: TSTupleType[217,241]
      elementTypes[0]: TSNamedTupleMember[218,222]
        label: Identifier[218,219] name="a"
        elementType: TSTypeReference[221,222]
          typeName: Identifier[221,222] name="b"
      elementTypes[1]: TSNamedTupleMember[224,229] optional
        label: Identifier[224,225] name="c"
        elementType: TSTypeReference[228,229]
          typeName: Identifier[228,229] name="d"
      elementTypes[2]: TSRestType[231,240]
        typeAnnotation: TSNamedTupleMember[234,240]
          label: Identifier[234,235] name="e"
          elementType: TSArrayType[237,240]
            elementType: TSTypeReference[237,238]
              typeName: Identifier[237,238] name="f"
  body[13]: TSTypeAliasDeclaration[243,262]
    id: Identifier[248,249] name="A"
    typeAnnotation: TSTupleType[252,261]
      elementTypes[0]: TSNamedTupleMember[253,257]
        label: Identifier[253,254] name="a"
        elementType: TSTypeReference[256,257]
          typeName: Identifier[256,257] name="b"
      elementTypes[1]: TSTypeReference[259,260]
        typeName: Identifier[259,260] name="c"
  body[14]: TSTypeAliasDeclaration[263,287]
    id: Identifier[268,269] name="A"
    typeAnnotation: TSTupleType[272,286]
      elementTypes[0]: TSArrayType[273,276]
        elementType: TSTypeReference[273,274]
          typeName: Identifier[273,274] name="a"
      elementTypes[1]: TSOptionalType[278,285]
        typeAnnotation: TSIndexedAccessType[278,284]
          objectType: TSTypeReference[278,279]
            typeName: Identifier[278,279] name="b"
          indexType: TSLiteralType[280,283]
            literal: Literal[280,283] value="c" raw="\"c\""
  body[15]: TSTypeAliasDeclaration[288,321]
    id: Identifier[293,294] name="A"
    typeAnnotation: TSTupleType[297,320]
      elementTypes[0]: TSFunctionType[298,306]
        params: Identifier[299,300] name="a"
        returnType: TSTypeAnnotation[302,306]
          typeAnnotation: TSTypeReference[305,306]
            typeName: Identifier[305,306] name="b"
      elementTypes[1]: TSConstructorType[308,319]
        returnType: TSTypeAnnotation[315,319]
          typeAnnotation: TSTypeReference[318,319]
            typeName: Identifier[318,319] name="c"
  body[16]: TSTypeAliasDeclaration[322,346]
    id: Identifier[327,328] name="A"
    typeAnnotation: TSTupleType[331,345]
      elementTypes[0]: TSUnionType[332,337]
        types[0]: TSTypeReference[332,333]
          typeName: Identifier[332,333] name="a"
        types[1]: TSTypeReference[336,337]
          typeName: Identifier[336,337] name="b"
      elementTypes[1]: TSIntersectionType[339,344]
        types[0]: TSTypeReference[339,340]
          typeName: Identifier[339,340] name="c"
        types[1]: TSTypeReference[343,344]
          typeName: Identifier[343,344] name="d"
  body[17]: TSTypeAliasDeclaration[347,372]
    id: Identifier[352,353] name="A"
    typeAnnotation: TSTupleType[356,371]
      elementTypes[0]: TSTupleType[357,360]
        elementTypes: TSTypeReference[358,359]
          typeName: Identifier[358,359] name="a"
      elementTypes[1]: TSTupleType[362,370]
        elementTypes[0]: TSTypeReference[363,364]
          typeName: Identifier[363,364] name="b"
        elementTypes[1]: TSTupleType[366,369]
          elementTypes: TSTypeReference[367,368]
            typeName: Identifier[367,368] name="c"
  body[18]: TSTypeAliasDeclaration[373,404]
    id: Identifier[378,379] name="A"
    typeAnnotation: TSTupleType[382,403]
      elementTypes: TSConditionalType[383,402]
        checkType: TSTypeReference[383,384]
          typeName: Identifier[383,384] name="a"
        extendsType: TSTypeReference[393,394]
          typeName: Identifier[393,394] name="b"
        trueType: TSTypeReference[397,398]
          typeName: Identifier[397,398] name="c"
        falseType: TSTypeReference[401,402]
          typeName: Identifier[401,402] name="d"
  body[19]: TSTypeAliasDeclaration[405,428]
    id: Identifier[410,411] name="A"
    typeAnnotation: TSTupleType[414,427]
      elementTypes[0]: TSTypeReference[415,420]
        typeName: TSQualifiedName[415,420]
          left: TSQualifiedName[415,418]
            left: Identifier[415,416] name="a"
            right: Identifier[417,418] name="b"
          right: Identifier[419,420] name="c"
      elementTypes[1]: TSTypeReference[422,426]
        typeName: Identifier[422,423] name="d"
        typeArguments: TSTypeParameterInstantiation[423,426]
          params: TSTypeReference[424,425]
            typeName: Identifier[424,425] name="e"
  body[20]: TSTypeAliasDeclaration[429,479]
    id: Identifier[434,435] name="A"
    typeAnnotation: TSTupleType[438,478]
      elementTypes[0]: TSNamedTupleMember[439,448]
        label: Identifier[439,445] name="string"
        elementType: TSTypeReference[447,448]
          typeName: Identifier[447,448] name="a"
      elementTypes[1]: TSNamedTupleMember[450,459]
        label: Identifier[450,456] name="number"
        elementType: TSTypeReference[458,459]
          typeName: Identifier[458,459] name="b"
      elementTypes[2]: TSNamedTupleMember[461,468]
        label: Identifier[461,465] name="null"
        elementType: TSTypeReference[467,468]
          typeName: Identifier[467,468] name="c"
      elementTypes[3]: TSNamedTupleMember[470,477]
        label: Identifier[470,474] name="this"
        elementType: TSTypeReference[476,477]
          typeName: Identifier[476,477] name="d"
  body[21]: TSTypeAliasDeclaration[480,507]
    id: Identifier[485,486] name="A"
    typeAnnotation: TSTupleType[489,506]
      elementTypes: TSRestType[490,505]
        typeAnnotation: TSTypeOperator[493,505] operator="readonly"
          typeAnnotation: TSArrayType[502,505]
            elementType: TSTypeReference[502,503]
              typeName: Identifier[502,503] name="a"
  body[22]: TSTypeAliasDeclaration[508,535]
    id: Identifier[513,514] name="A"
    typeAnnotation: TSTupleType[517,534]
      elementTypes[0]: TSRestType[518,527]
        typeAnnotation: TSTupleType[521,527]
          elementTypes[0]: TSTypeReference[522,523]
            typeName: Identifier[522,523] name="a"
          elementTypes[1]: TSTypeReference[525,526]
            typeName: Identifier[525,526] name="b"
      elementTypes[1]: TSRestType[529,533]
        typeAnnotation: TSTypeReference[532,533]
          typeName: Identifier[532,533] name="c"
  body[23]: TSTypeAliasDeclaration[536,561]
    id: Identifier[541,542] name="A"
    typeAnnotation: TSTypeOperator[545,560] operator="readonly"
      typeAnnotation: TSTupleType[554,560]
        elementTypes: TSNamedTupleMember[555,559]
          label: Identifier[555,556] name="a"
          elementType: TSTypeReference[558,559]
            typeName: Identifier[558,559] name="b"
  body[24]: TSTypeAliasDeclaration[562,605]
    id: Identifier[567,568] name="A"
    typeAnnotation: TSTupleType[571,604]
      elementTypes[0]: TSTypeReference[584,585]
        typeName: Identifier[584,585] name="a"
      elementTypes[1]: TSTypeReference[601,602]
        typeName: Identifier[601,602] name="b"
  body[25]: TSTypeAliasDeclaration[606,629]
    id: Identifier[611,612] name="A"
    typeAnnotation: TSIndexedAccessType[615,628]
      objectType: TSTupleType[615,618]
        elementTypes: TSTypeReference[616,617]
          typeName: Identifier[616,617] name="a"
      indexType: TSLiteralType[619,627]
        literal: Literal[619,627] value="length" raw="\"length\""
  body[26]: TSTypeAliasDeclaration[630,646]
    id: Identifier[635,636] name="A"
    typeAnnotation: TSArrayType[639,645]
      elementType: TSTupleType[639,643]
        elementTypes: TSOptionalType[640,642]
          typeAnnotation: TSTypeReference[640,641]
            typeName: Identifier[640,641] name="a"
  body[27]: TSTypeAliasDeclaration[647,668]
    id: Identifier[652,653] name="A"
    typeAnnotation: TSTupleType[656,667]
      elementTypes: TSOptionalType[657,666]
        typeAnnotation: TSTypeQuery[657,665]
          exprName: Identifier[664,665] name="a"
  body[28]: TSTypeAliasDeclaration[669,681]
    id: Identifier[674,675] name="A"
    typeAnnotation: TSLiteralType[678,680]
      literal: TemplateLiteral[678,680]
        quasis: TemplateElement[679,679] value={"raw":"","cooked":""} tail
  body[29]: TSTypeAliasDeclaration[682,695]
    id: Identifier[687,688] name="A"
    typeAnnotation: TSLiteralType[691,694]
      literal: TemplateLiteral[691,694]
        quasis: TemplateElement[692,693] value={"raw":"a","cooked":"a"} tail
  body[30]: TSTypeAliasDeclaration[696,712]
    id: Identifier[701,702] name="A"
    typeAnnotation: TSTemplateLiteralType[705,711]
      quasis[0]: TemplateElement[706,706] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[710,710] value={"raw":"","cooked":""} tail
      types: TSTypeReference[708,709]
        typeName: Identifier[708,709] name="a"
  body[31]: TSTypeAliasDeclaration[713,736]
    id: Identifier[718,719] name="A"
    typeAnnotation: TSTemplateLiteralType[722,735]
      quasis[0]: TemplateElement[723,724] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[728,729] value={"raw":"c","cooked":"c"}
      quasis[2]: TemplateElement[733,734] value={"raw":"e","cooked":"e"} tail
      types[0]: TSTypeReference[726,727]
        typeName: Identifier[726,727] name="b"
      types[1]: TSTypeReference[731,732]
        typeName: Identifier[731,732] name="d"
  body[32]: TSTypeAliasDeclaration[737,757]
    id: Identifier[742,743] name="A"
    typeAnnotation: TSTemplateLiteralType[746,756]
      quasis[0]: TemplateElement[747,747] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[755,755] value={"raw":"","cooked":""} tail
      types: TSUnionType[749,754]
        types[0]: TSTypeReference[749,750]
          typeName: Identifier[749,750] name="a"
        types[1]: TSTypeReference[753,754]
          typeName: Identifier[753,754] name="b"
  body[33]: TSTypeAliasDeclaration[758,779]
    id: Identifier[763,764] name="A"
    typeAnnotation: TSTemplateLiteralType[767,778]
      quasis[0]: TemplateElement[768,768] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[777,777] value={"raw":"","cooked":""} tail
      types: TSTypeReference[770,776]
        typeName: Identifier[770,776] name="infer1"
  body[34]: TSTypeAliasDeclaration[780,807]
    id: Identifier[785,786] name="A"
    typeAnnotation: TSTemplateLiteralType[789,806]
      quasis[0]: TemplateElement[790,801] value={"raw":"a\\n\\u0041\\`","cooked":"a\nA`"}
      quasis[1]: TemplateElement[805,805] value={"raw":"","cooked":""} tail
      types: TSTypeReference[803,804]
        typeName: Identifier[803,804] name="b"
  body[35]: TSTypeAliasDeclaration[808,829]
    id: Identifier[813,814] name="A"
    typeAnnotation: TSTemplateLiteralType[817,828]
      quasis[0]: TemplateElement[818,818] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[827,827] value={"raw":"","cooked":""} tail
      types: TSTemplateLiteralType[820,826]
        quasis[0]: TemplateElement[821,821] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[825,825] value={"raw":"","cooked":""} tail
        types: TSTypeReference[823,824]
          typeName: Identifier[823,824] name="a"
  body[36]: TSTypeAliasDeclaration[830,875]
    id: Identifier[835,836] name="A"
    typeAnnotation: TSTemplateLiteralType[839,874]
      quasis[0]: TemplateElement[840,840] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[873,873] value={"raw":"","cooked":""} tail
      types: TSConditionalType[842,872]
        checkType: TSTypeReference[842,843]
          typeName: Identifier[842,843] name="a"
        extendsType: TSTemplateLiteralType[852,864]
          quasis[0]: TemplateElement[853,853] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[863,863] value={"raw":"","cooked":""} tail
          types: TSInferType[855,862]
            typeParameter: TSTypeParameter[861,862]
              name: Identifier[861,862] name="B"
        trueType: TSTypeReference[867,868]
          typeName: Identifier[867,868] name="B"
        falseType: TSTypeReference[871,872]
          typeName: Identifier[871,872] name="c"
  body[37]: TSTypeAliasDeclaration[876,904]
    id: Identifier[881,882] name="A"
    typeAnnotation: TSTemplateLiteralType[885,903]
      quasis[0]: TemplateElement[886,886] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[902,902] value={"raw":"","cooked":""} tail
      types: TSIndexedAccessType[888,901]
        objectType: TSTypeLiteral[888,896]
          members: TSPropertySignature[890,894]
            key: Identifier[890,891] name="a"
            typeAnnotation: TSTypeAnnotation[891,894]
              typeAnnotation: TSTypeReference[893,894]
                typeName: Identifier[893,894] name="b"
        indexType: TSLiteralType[897,900]
          literal: Literal[897,900] value="a" raw="\"a\""
  body[38]: TSTypeAliasDeclaration[905,932]
    id: Identifier[910,911] name="A"
    typeAnnotation: TSTemplateLiteralType[914,931]
      quasis[0]: TemplateElement[915,921] value={"raw":"\nline\n","cooked":"\nline\n"}
      quasis[1]: TemplateElement[925,930] value={"raw":"\nline","cooked":"\nline"} tail
      types: TSTypeReference[923,924]
        typeName: Identifier[923,924] name="a"
  body[39]: TSTypeAliasDeclaration[933,948]
    id: Identifier[938,939] name="A"
    typeAnnotation: TSArrayType[942,947]
      elementType: TSLiteralType[942,945]
        literal: TemplateLiteral[942,945]
          quasis: TemplateElement[943,944] value={"raw":"a","cooked":"a"} tail
  body[40]: TSTypeAliasDeclaration[949,990]
    id: Identifier[954,955] name="A"
    typeAnnotation: TSIndexedAccessType[958,989]
      objectType: TSTemplateLiteralType[958,979]
        quasis[0]: TemplateElement[959,959] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[968,969] value={"raw":"-","cooked":"-"}
        quasis[2]: TemplateElement[978,978] value={"raw":"","cooked":""} tail
        types[0]: TSStringKeyword[961,967]
        types[1]: TSNumberKeyword[971,977]
      indexType: TSLiteralType[980,988]
        literal: Literal[980,988] value="length" raw="\"length\""
  body[41]: TSTypeAliasDeclaration[991,1010]
    id: Identifier[996,997] name="A"
    typeAnnotation: TSTemplateLiteralType[1000,1009]
      quasis[0]: TemplateElement[1001,1001] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[1008,1008] value={"raw":"","cooked":""} tail
      types: TSTypeReference[1003,1007]
        typeName: Identifier[1003,1004] name="A"
        typeArguments: TSTypeParameterInstantiation[1004,1007]
          params: TSTypeReference[1005,1006]
            typeName: Identifier[1005,1006] name="B"
  body[42]: TSTypeAliasDeclaration[1011,1033]
    id: Identifier[1016,1017] name="A"
    typeAnnotation: TSTemplateLiteralType[1020,1032]
      quasis[0]: TemplateElement[1021,1021] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[1031,1031] value={"raw":"","cooked":""} tail
      types: TSTypeReference[1023,1030]
        typeName: Identifier[1023,1024] name="A"
        typeArguments: TSTypeParameterInstantiation[1024,1030]
          params: TSTypeReference[1025,1029]
            typeName: Identifier[1025,1026] name="B"
            typeArguments: TSTypeParameterInstantiation[1026,1029]
              params: TSTypeReference[1027,1028]
                typeName: Identifier[1027,1028] name="C"
```

## tokenizes: tokens

```
;[0,1] ;[13,14] ;[27,28] ;[42,43] ;[59,60] ;[74,75] ;[92,93] ;[109,110] ;[131,132] ;[151,152] ;[168,169] ;[186,187] ;[208,209] ;[243,244] ;[263,264] ;[288,289] ;[322,323] ;[347,348] ;[373,374] ;[405,406] ;[429,430] ;[480,481] ;[508,509] ;[536,537] ;[562,563] ;[606,607] ;[630,631] ;[647,648] ;[669,670] ;[682,683] ;[696,697] ;[713,714] ;[737,738] ;[758,759] ;[780,781] ;[808,809] ;[830,831] ;[876,877] ;[905,906] ;[933,934] ;[949,950] ;[991,992] ;[1011,1012] end=1034
```

## parses: tree

```
Program[0,1034] sourceType="module"
```

## prints {"mode":"copy"}: code

```
;           
;            
;             
;               
;             
;                
;               
;                    
;                  
;               
;                
;                    
;                                 
;                  
;                       
;                                
;                       
;                        
;                              
;                      
;                                                 
;                          
;                          
;                        
;         
         
   
               
  
;                      
;               
;                    
;           
;            
;               
;                      
;                   
;                    
;                          
;                    
;                                            
;                           
;         
    
    
      
;              
;                                        
;                  
;                     

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = [];
type A = [a];
type A = [a];
type A = [a, b];
type A = [a?];
type A = [a, b?];
type A = [...a];
type A = [a, ...b[]];
type A = [...a, b];
type A = [a: b];
type A = [a?: b];
type A = [...a: b[]];
type A = [a: b, c?: d, ...e: f[]];
type A = [a: b, c];
type A = [a[], b["c"]?];
type A = [(a) => b, new () => c];
type A = [a | b, c & d];
type A = [[a], [b, [c]]];
type A = [a extends b ? c : d];
type A = [a.b.c, d<e>];
type A = [string: a, number: b, null: c, this: d];
type A = [...(readonly a[])];
type A = [...[a, b], ...c];
type A = readonly [a: b];
type A = [a, b];
type A = [a]["length"];
type A = [a?][];
type A = [typeof a?];
type A = ``;
type A = `a`;
type A = `${a}`;
type A = `a${b}c${d}e`;
type A = `${a | b}`;
type A = `${infer1}`;
type A = `a\n\u0041\`${b}`;
type A = `${`${a}`}`;
type A = `${a extends `${infer B}` ? B : c}`;
type A = `${{ a: b }["a"]}`;
type A = `
line
${a}
line`;
type A = `a`[];
type A = `${string}-${number}`["length"];
type A = `${A<B>}`;
type A = `${A<B<C>>}`;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=[];type A=[a];type A=[a];type A=[a,b];type A=[a?];type A=[a,b?];type A=[...a];type A=[a,...b[]];type A=[...a,b];type A=[a:b];type A=[a?:b];type A=[...a:b[]];type A=[a:b,c?:d,...e:f[]];type A=[a:b,c];type A=[a[],b["c"]?];type A=[(a)=>b,new()=>c];type A=[a|b,c&d];type A=[[a],[b,[c]]];type A=[a extends b?c:d];type A=[a.b.c,d<e>];type A=[string:a,number:b,null:c,this:d];type A=[...readonly a[]];type A=[...[a,b],...c];type A=readonly[a:b];type A=[a,b];type A=[a]["length"];type A=[a?][];type A=[typeof a?];type A=``;type A=`a`;type A=`${a}`;type A=`a${b}c${d}e`;type A=`${a|b}`;type A=`${infer1}`;type A=`a\n\u0041\`${b}`;type A=`${`${a}`}`;type A=`${a extends`${infer B}`?B:c}`;type A=`${{a:b}["a"]}`;type A=`
line
${a}
line`;type A=`a`[];type A=`${string}-${number}`["length"];type A=`${A<B>}`;type A=`${A<B<C>>}`;
```

## blanks: code

```
class A {}
{
	class A    {}
}
{
	class A                  {}
}
{
	class A                        {}
}
{
	class A          {}
}
{
	class A extends B {}
}
{
	class A extends B    {}
}
{
	class A extends B.C    {}
}
{
	class A extends (B     ) {}
}
{
	class A extends B()    {}
}
{
	class A extends B   () {}
}
{
	class A extends B   ()    {}
}
{
	class A extends f   (b) {}
}
{
	class A              {}
}
{
	class A                      {}
}
{
	class A extends B              {}
}
{
	class A    extends B                       {}
}
let a = class {};
{
	let a = class    {};
}
{
	let a = class              {};
}
{
	let a = class B                 {};
}
{
	let a = class extends B    {};
}
{
	         class A {}
}
{
	         class A    extends B {}
}
;                 
;                          
{
	abstract
	class A {}
}
{
	class A { a; }
}
{
	class A { a    }
}
{
	class A { a    = c }
}
{
	class A { a = b      }
}
{
	class A { a     }
}
{
	class A { a ; }
}
{
	class A { a     }
}
{
	class A { "a"   ; 1   ; [d]   ; #f   ; #h     }
}
{
	class A { static a    }
}
{
	class A { ;        a    }
}
{
	class A { ;      a; ;       b; ;         c }
}
{
	class A { ;               a; ;       static          b    = d }
}
{
	class A { ;            }
}
{
	         class A { ;           ;              ;                    ;                  ;                                }
}
{
	         class A { ;                ;                 ;                    ;                  }
}
{
	class A { a() {} }
}
{
	class A { a()    {} }
}
{
	class A { a   (b   )    { return b } }
}
{
	class A { a () {} }
}
{
	class A { a ()    {} }
}
{
	class A { "a"() {} 1() {} [b]() {} #c() {} }
}
{
	class A { async a()             {} *c()    {} async *e   () {} }
}
{
	class A { static a() {} static async b() {} static *c() {} static async *d() {} }
}
{
	class A { ;      a() {} ;       static b() {} ;         async c() {} ;      *d() {} ;      async *e() {} }
}
{
	class A { get a()    { return 1 } set a(c   ) {} }
}
{
	class A { static get a()    { return 1 } ;      static set a(c) {} }
}
{
	class A { ;       ;           a(f ) {} }
}
{
	class A { ;              ;                  constructor(a    ) {} }
}
{
	class A { constructor(readonly) {} }
}
{
	class A { ;      constructor() {} }
}
{
	class A { ;                      ;       constructor(a ) {} }
}
{
	class A { "constructor"() {} }
}
{
	class A { ;              }
}
{
	class A { ;                     }
}
{
	class A { ;                        ;                              }
}
{
	class A { ;               [c]   ; [e]()    {} }
}
{
	class A { static {} }
}
{
	class A { static { let a    = c     ; } }
}
{
	class A { static; public; private; readonly; declare; abstract; override }
}
{
	class A { static = 1; public = 2; readonly = 3; declare = 4; abstract = 5; override = 6 }
}
{
	class A { static   ; public   ; readonly   ; declare   ; abstract   ; override    }
}
{
	class A { static() {} public() {} readonly() {} declare() {} abstract() {} override() {} }
}
{
	class A { static   () {} public   () {} readonly   () {} get   () {} set   () {} async   () {} }
}
{
	class A { static    ; readonly    ; get    ; set    ; async     }
}
{
	class A { static    ; readonly    ; get    ; async     }
}
{
	class A { static static; static readonly; static public; ;      public; ;        readonly }
}
{
	class A { get; set; async; static get; static set; static async }
}
{
	class A { get
	a() {} }
}
{
	class A { readonly
	a }
}
{
	class A { public
	a }
}
{
	class A { static
	a }
}
{
	class A { declare
	a }
}
{
	class A { a
	b }
}
{
	class A { a   
	c    }
}
{
	class A { a;  
	[c] }
}
{
	class A { a   
	*c() {} }
}
{
	class A { a
	["b"]    }
}
{
	class A { a        ; ; ; b }
}
{
	class A { in; instanceof; type; of; as; is; new; class; if }
}
{
	class A { a   ; } class C {}
}
{
	class A { a = (b   )    => e; f = async    (g   ) => g }
}
{
	class A { a          = () => c }
}
{
	class A { a           = {} }
}
{
	class A { #a    ; ;        #c = 1; static #d; ;         }
}
{
	class A { static async; static async a() {} static          async }
}
{
	class A    { a   ; b(c   )       { return this } d()            { return true } f()               {} }
}
{
	class A { m(       ) {} }
}
{
	class A { ;             ;            ;              }
}
;                                                                                                               
;                       
        
;                                              
{
	class A { a() { super.b   (d); super.e ; } }
}
{
	class A { ;      a = 1; b() {} ; }
}
{
	class A { accessor; }
}
{
	class A { accessor = 1; accessor() {} }
}
{
	class A { accessor    }
}

```

## writes TypeScript's nodes: tree

```
Program[0,4676] sourceType="module"
  body[0]: ClassDeclaration[0,10]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,10]
  body[1]: BlockStatement[11,29]
    body: ClassDeclaration[14,27]
      id: Identifier[20,21] name="A"
      typeParameters: TSTypeParameterDeclaration[21,24]
        params: TSTypeParameter[22,23]
          name: Identifier[22,23] name="T"
      body: ClassBody[25,27]
  body[2]: BlockStatement[30,62]
    body: ClassDeclaration[33,60]
      id: Identifier[39,40] name="A"
      typeParameters: TSTypeParameterDeclaration[40,57]
        params: TSTypeParameter[41,56]
          name: Identifier[41,42] name="T"
          constraint: TSTypeReference[51,52]
            typeName: Identifier[51,52] name="U"
          default: TSTypeReference[55,56]
            typeName: Identifier[55,56] name="V"
      body: ClassBody[58,60]
  body[3]: BlockStatement[63,101]
    body: ClassDeclaration[66,99]
      id: Identifier[72,73] name="A"
      typeParameters: TSTypeParameterDeclaration[73,96]
        params[0]: TSTypeParameter[74,78] in
          name: Identifier[77,78] name="T"
        params[1]: TSTypeParameter[80,85] out
          name: Identifier[84,85] name="U"
        params[2]: TSTypeParameter[87,95] in out
          name: Identifier[94,95] name="V"
      body: ClassBody[97,99]
  body[4]: BlockStatement[102,126]
    body: ClassDeclaration[105,124]
      id: Identifier[111,112] name="A"
      typeParameters: TSTypeParameterDeclaration[112,121]
        params: TSTypeParameter[113,120] const
          name: Identifier[119,120] name="T"
      body: ClassBody[122,124]
  body[5]: BlockStatement[127,152]
    body: ClassDeclaration[130,150]
      id: Identifier[136,137] name="A"
      superClass: Identifier[146,147] name="B"
      body: ClassBody[148,150]
  body[6]: BlockStatement[153,181]
    body: ClassDeclaration[156,179]
      id: Identifier[162,163] name="A"
      superClass: Identifier[172,173] name="B"
      superTypeArguments: TSTypeParameterInstantiation[173,176]
        params: TSTypeReference[174,175]
          typeName: Identifier[174,175] name="c"
      body: ClassBody[177,179]
  body[7]: BlockStatement[182,212]
    body: ClassDeclaration[185,210]
      id: Identifier[191,192] name="A"
      superClass: MemberExpression[201,204]
        object: Identifier[201,202] name="B"
        property: Identifier[203,204] name="C"
      superTypeArguments: TSTypeParameterInstantiation[204,207]
        params: TSTypeReference[205,206]
          typeName: Identifier[205,206] name="d"
      body: ClassBody[208,210]
  body[8]: BlockStatement[213,245]
    body: ClassDeclaration[216,243]
      id: Identifier[222,223] name="A"
      superClass: TSAsExpression[233,239]
        expression: Identifier[233,234] name="B"
        typeAnnotation: TSTypeReference[238,239]
          typeName: Identifier[238,239] name="c"
      body: ClassBody[241,243]
  body[9]: BlockStatement[246,276]
    body: ClassDeclaration[249,274]
      id: Identifier[255,256] name="A"
      superClass: CallExpression[265,268]
        callee: Identifier[265,266] name="B"
      superTypeArguments: TSTypeParameterInstantiation[268,271]
        params: TSTypeReference[269,270]
          typeName: Identifier[269,270] name="c"
      body: ClassBody[272,274]
  body[10]: BlockStatement[277,307]
    body: ClassDeclaration[280,305]
      id: Identifier[286,287] name="A"
      superClass: CallExpression[296,302]
        callee: Identifier[296,297] name="B"
        typeArguments: TSTypeParameterInstantiation[297,300]
          params: TSTypeReference[298,299]
            typeName: Identifier[298,299] name="c"
      body: ClassBody[303,305]
  body[11]: BlockStatement[308,341]
    body: ClassDeclaration[311,339]
      id: Identifier[317,318] name="A"
      superClass: CallExpression[327,333]
        callee: Identifier[327,328] name="B"
        typeArguments: TSTypeParameterInstantiation[328,331]
          params: TSTypeReference[329,330]
            typeName: Identifier[329,330] name="c"
      superTypeArguments: TSTypeParameterInstantiation[333,336]
        params: TSTypeReference[334,335]
          typeName: Identifier[334,335] name="d"
      body: ClassBody[337,339]
  body[12]: BlockStatement[342,373]
    body: ClassDeclaration[345,371]
      id: Identifier[351,352] name="A"
      superClass: CallExpression[361,368]
        callee: Identifier[361,362] name="f"
        typeArguments: TSTypeParameterInstantiation[362,365]
          params: TSTypeReference[363,364]
            typeName: Identifier[363,364] name="a"
        arguments: Identifier[366,367] name="b"
      body: ClassBody[369,371]
  body[13]: BlockStatement[374,402]
    body: ClassDeclaration[377,400]
      id: Identifier[383,384] name="A"
      implements: TSClassImplements[396,397]
        expression: Identifier[396,397] name="B"
      body: ClassBody[398,400]
  body[14]: BlockStatement[403,439]
    body: ClassDeclaration[406,437]
      id: Identifier[412,413] name="A"
      implements[0]: TSClassImplements[425,426]
        expression: Identifier[425,426] name="B"
      implements[1]: TSClassImplements[428,434]
        expression: MemberExpression[428,431]
          object: Identifier[428,429] name="C"
          property: Identifier[430,431] name="D"
        typeArguments: TSTypeParameterInstantiation[431,434]
          params: TSTypeReference[432,433]
            typeName: Identifier[432,433] name="e"
      body: ClassBody[435,437]
  body[15]: BlockStatement[440,478]
    body: ClassDeclaration[443,476]
      id: Identifier[449,450] name="A"
      superClass: Identifier[459,460] name="B"
      implements: TSClassImplements[472,473]
        expression: Identifier[472,473] name="C"
      body: ClassBody[474,476]
  body[16]: BlockStatement[479,529]
    body: ClassDeclaration[482,527]
      id: Identifier[488,489] name="A"
      typeParameters: TSTypeParameterDeclaration[489,492]
        params: TSTypeParameter[490,491]
          name: Identifier[490,491] name="T"
      superClass: Identifier[501,502] name="B"
      superTypeArguments: TSTypeParameterInstantiation[502,505]
        params: TSTypeReference[503,504]
          typeName: Identifier[503,504] name="T"
      implements[0]: TSClassImplements[517,521]
        expression: Identifier[517,518] name="C"
        typeArguments: TSTypeParameterInstantiation[518,521]
          params: TSTypeReference[519,520]
            typeName: Identifier[519,520] name="T"
      implements[1]: TSClassImplements[523,524]
        expression: Identifier[523,524] name="D"
      body: ClassBody[525,527]
  body[17]: VariableDeclaration[530,547] kind="let"
    declarations: VariableDeclarator[534,546]
      id: Identifier[534,535] name="a"
      init: ClassExpression[538,546]
        body: ClassBody[544,546]
  body[18]: BlockStatement[548,573]
    body: VariableDeclaration[551,571] kind="let"
      declarations: VariableDeclarator[555,570]
        id: Identifier[555,556] name="a"
        init: ClassExpression[559,570]
          typeParameters: TSTypeParameterDeclaration[564,567]
            params: TSTypeParameter[565,566]
              name: Identifier[565,566] name="T"
          body: ClassBody[568,570]
  body[19]: BlockStatement[574,609]
    body: VariableDeclaration[577,607] kind="let"
      declarations: VariableDeclarator[581,606]
        id: Identifier[581,582] name="a"
        init: ClassExpression[585,606]
          implements: TSClassImplements[602,603]
            expression: Identifier[602,603] name="B"
          body: ClassBody[604,606]
  body[20]: BlockStatement[610,650]
    body: VariableDeclaration[613,648] kind="let"
      declarations: VariableDeclarator[617,647]
        id: Identifier[617,618] name="a"
        init: ClassExpression[621,647]
          id: Identifier[627,628] name="B"
          typeParameters: TSTypeParameterDeclaration[628,631]
            params: TSTypeParameter[629,630]
              name: Identifier[629,630] name="T"
          implements: TSClassImplements[643,644]
            expression: Identifier[643,644] name="C"
          body: ClassBody[645,647]
  body[21]: BlockStatement[651,686]
    body: VariableDeclaration[654,684] kind="let"
      declarations: VariableDeclarator[658,683]
        id: Identifier[658,659] name="a"
        init: ClassExpression[662,683]
          superClass: Identifier[676,677] name="B"
          superTypeArguments: TSTypeParameterInstantiation[677,680]
            params: TSTypeReference[678,679]
              typeName: Identifier[678,679] name="c"
          body: ClassBody[681,683]
  body[22]: BlockStatement[687,711]
    body: ClassDeclaration[690,709] abstract
      id: Identifier[705,706] name="A"
      body: ClassBody[707,709]
  body[23]: BlockStatement[712,749]
    body: ClassDeclaration[715,747] abstract
      id: Identifier[730,731] name="A"
      typeParameters: TSTypeParameterDeclaration[731,734]
        params: TSTypeParameter[732,733]
          name: Identifier[732,733] name="T"
      superClass: Identifier[743,744] name="B"
      body: ClassBody[745,747]
  body[24]: ClassDeclaration[750,768] declare
    id: Identifier[764,765] name="A"
    body: ClassBody[766,768]
  body[25]: ClassDeclaration[769,796] declare abstract
    id: Identifier[792,793] name="A"
    body: ClassBody[794,796]
  body[26]: BlockStatement[797,822]
    body[0]: ExpressionStatement[800,808]
      expression: Identifier[800,808] name="abstract"
    body[1]: ClassDeclaration[810,820]
      id: Identifier[816,817] name="A"
      body: ClassBody[818,820]
  body[27]: BlockStatement[823,842]
    body: ClassDeclaration[826,840]
      id: Identifier[832,833] name="A"
      body: ClassBody[834,840]
        body: PropertyDefinition[836,838]
          key: Identifier[836,837] name="a"
  body[28]: BlockStatement[843,864]
    body: ClassDeclaration[846,862]
      id: Identifier[852,853] name="A"
      body: ClassBody[854,862]
        body: PropertyDefinition[856,860]
          key: Identifier[856,857] name="a"
          typeAnnotation: TSTypeAnnotation[857,860]
            typeAnnotation: TSTypeReference[859,860]
              typeName: Identifier[859,860] name="b"
  body[29]: BlockStatement[865,890]
    body: ClassDeclaration[868,888]
      id: Identifier[874,875] name="A"
      body: ClassBody[876,888]
        body: PropertyDefinition[878,886]
          key: Identifier[878,879] name="a"
          typeAnnotation: TSTypeAnnotation[879,882]
            typeAnnotation: TSTypeReference[881,882]
              typeName: Identifier[881,882] name="b"
          value: Identifier[885,886] name="c"
  body[30]: BlockStatement[891,918]
    body: ClassDeclaration[894,916]
      id: Identifier[900,901] name="A"
      body: ClassBody[902,916]
        body: PropertyDefinition[904,914]
          key: Identifier[904,905] name="a"
          value: TSAsExpression[908,914]
            expression: Identifier[908,909] name="b"
            typeAnnotation: TSTypeReference[913,914]
              typeName: Identifier[913,914] name="c"
  body[31]: BlockStatement[919,941]
    body: ClassDeclaration[922,939]
      id: Identifier[928,929] name="A"
      body: ClassBody[930,939]
        body: PropertyDefinition[932,937] optional
          key: Identifier[932,933] name="a"
          typeAnnotation: TSTypeAnnotation[934,937]
            typeAnnotation: TSTypeReference[936,937]
              typeName: Identifier[936,937] name="b"
  body[32]: BlockStatement[942,962]
    body: ClassDeclaration[945,960]
      id: Identifier[951,952] name="A"
      body: ClassBody[953,960]
        body: PropertyDefinition[955,958] optional
          key: Identifier[955,956] name="a"
  body[33]: BlockStatement[963,985]
    body: ClassDeclaration[966,983]
      id: Identifier[972,973] name="A"
      body: ClassBody[974,983]
        body: PropertyDefinition[976,981] definite
          key: Identifier[976,977] name="a"
          typeAnnotation: TSTypeAnnotation[978,981]
            typeAnnotation: TSTypeReference[980,981]
              typeName: Identifier[980,981] name="b"
  body[34]: BlockStatement[986,1038]
    body: ClassDeclaration[989,1036]
      id: Identifier[995,996] name="A"
      body: ClassBody[997,1036]
        body[0]: PropertyDefinition[999,1006]
          key: Literal[999,1002] value="a" raw="\"a\""
          typeAnnotation: TSTypeAnnotation[1002,1005]
            typeAnnotation: TSTypeReference[1004,1005]
              typeName: Identifier[1004,1005] name="b"
        body[1]: PropertyDefinition[1007,1012]
          key: Literal[1007,1008] value=1 raw="1"
          typeAnnotation: TSTypeAnnotation[1008,1011]
            typeAnnotation: TSTypeReference[1010,1011]
              typeName: Identifier[1010,1011] name="c"
        body[2]: PropertyDefinition[1013,1020] computed
          key: Identifier[1014,1015] name="d"
          typeAnnotation: TSTypeAnnotation[1016,1019]
            typeAnnotation: TSTypeReference[1018,1019]
              typeName: Identifier[1018,1019] name="e"
        body[3]: PropertyDefinition[1021,1027]
          key: PrivateIdentifier[1021,1023] name="f"
          typeAnnotation: TSTypeAnnotation[1023,1026]
            typeAnnotation: TSTypeReference[1025,1026]
              typeName: Identifier[1025,1026] name="g"
        body[4]: PropertyDefinition[1028,1034] optional
          key: PrivateIdentifier[1028,1030] name="h"
          typeAnnotation: TSTypeAnnotation[1031,1034]
            typeAnnotation: TSTypeReference[1033,1034]
              typeName: Identifier[1033,1034] name="i"
  body[35]: BlockStatement[1039,1067]
    body: ClassDeclaration[1042,1065]
      id: Identifier[1048,1049] name="A"
      body: ClassBody[1050,1065]
        body: PropertyDefinition[1052,1063] static
          key: Identifier[1059,1060] name="a"
          typeAnnotation: TSTypeAnnotation[1060,1063]
            typeAnnotation: TSTypeReference[1062,1063]
              typeName: Identifier[1062,1063] name="b"
  body[36]: BlockStatement[1068,1098]
    body: ClassDeclaration[1071,1096]
      id: Identifier[1077,1078] name="A"
      body: ClassBody[1079,1096]
        body: PropertyDefinition[1081,1094] readonly
          key: Identifier[1090,1091] name="a"
          typeAnnotation: TSTypeAnnotation[1091,1094]
            typeAnnotation: TSTypeReference[1093,1094]
              typeName: Identifier[1093,1094] name="b"
  body[37]: BlockStatement[1099,1148]
    body: ClassDeclaration[1102,1146]
      id: Identifier[1108,1109] name="A"
      body: ClassBody[1110,1146]
        body[0]: PropertyDefinition[1112,1121] accessibility="public"
          key: Identifier[1119,1120] name="a"
        body[1]: PropertyDefinition[1122,1132] accessibility="private"
          key: Identifier[1130,1131] name="b"
        body[2]: PropertyDefinition[1133,1144] accessibility="protected"
          key: Identifier[1143,1144] name="c"
  body[38]: BlockStatement[1149,1217]
    body: ClassDeclaration[1152,1215]
      id: Identifier[1158,1159] name="A"
      body: ClassBody[1160,1215]
        body[0]: PropertyDefinition[1162,1180] readonly accessibility="public"
          key: Identifier[1178,1179] name="a"
        body[1]: PropertyDefinition[1181,1213] static readonly accessibility="private"
          key: Identifier[1205,1206] name="b"
          typeAnnotation: TSTypeAnnotation[1206,1209]
            typeAnnotation: TSTypeReference[1208,1209]
              typeName: Identifier[1208,1209] name="c"
          value: Identifier[1212,1213] name="d"
  body[39]: BlockStatement[1218,1247]
    body: ClassDeclaration[1221,1245]
      id: Identifier[1227,1228] name="A"
      body: ClassBody[1229,1245]
        body: PropertyDefinition[1231,1243] declare
          key: Identifier[1239,1240] name="a"
          typeAnnotation: TSTypeAnnotation[1240,1243]
            typeAnnotation: TSTypeReference[1242,1243]
              typeName: Identifier[1242,1243] name="b"
  body[40]: BlockStatement[1248,1373]
    body: ClassDeclaration[1251,1371] abstract
      id: Identifier[1266,1267] name="A"
      body: ClassBody[1268,1371]
        body[0]: TSAbstractPropertyDefinition[1270,1281]
          key: Identifier[1279,1280] name="a"
        body[1]: TSAbstractPropertyDefinition[1282,1296]
          key: Identifier[1291,1292] name="b"
          typeAnnotation: TSTypeAnnotation[1292,1295]
            typeAnnotation: TSTypeReference[1294,1295]
              typeName: Identifier[1294,1295] name="c"
        body[2]: TSAbstractPropertyDefinition[1297,1317] readonly
          key: Identifier[1315,1316] name="d"
        body[3]: TSAbstractPropertyDefinition[1318,1336] accessibility="public"
          key: Identifier[1334,1335] name="e"
        body[4]: TSAbstractPropertyDefinition[1337,1369] readonly accessibility="protected"
          key: Identifier[1365,1366] name="f"
          typeAnnotation: TSTypeAnnotation[1366,1369]
            typeAnnotation: TSTypeReference[1368,1369]
              typeName: Identifier[1368,1369] name="g"
  body[41]: BlockStatement[1374,1474]
    body: ClassDeclaration[1377,1472] abstract
      id: Identifier[1392,1393] name="A"
      body: ClassBody[1394,1472]
        body[0]: TSAbstractMethodDefinition[1396,1412] kind="method"
          key: Identifier[1405,1406] name="a"
          value: TSEmptyBodyFunctionExpression[1406,1412]
            returnType: TSTypeAnnotation[1408,1411]
              typeAnnotation: TSTypeReference[1410,1411]
                typeName: Identifier[1410,1411] name="b"
        body[1]: TSAbstractMethodDefinition[1413,1430] optional kind="method"
          key: Identifier[1422,1423] name="c"
          value: TSEmptyBodyFunctionExpression[1424,1430]
            returnType: TSTypeAnnotation[1426,1429]
              typeAnnotation: TSTypeReference[1428,1429]
                typeName: Identifier[1428,1429] name="d"
        body[2]: TSAbstractMethodDefinition[1431,1451] kind="get"
          key: Identifier[1444,1445] name="e"
          value: TSEmptyBodyFunctionExpression[1445,1451]
            returnType: TSTypeAnnotation[1447,1450]
              typeAnnotation: TSTypeReference[1449,1450]
                typeName: Identifier[1449,1450] name="f"
        body[3]: TSAbstractMethodDefinition[1452,1470] kind="set"
          key: Identifier[1465,1466] name="e"
          value: TSEmptyBodyFunctionExpression[1466,1470]
            params: Identifier[1467,1468] name="g"
  body[42]: BlockStatement[1475,1498]
    body: ClassDeclaration[1478,1496]
      id: Identifier[1484,1485] name="A"
      body: ClassBody[1486,1496]
        body: MethodDefinition[1488,1494] kind="method"
          key: Identifier[1488,1489] name="a"
          value: FunctionExpression[1489,1494]
            body: BlockStatement[1492,1494]
  body[43]: BlockStatement[1499,1525]
    body: ClassDeclaration[1502,1523]
      id: Identifier[1508,1509] name="A"
      body: ClassBody[1510,1523]
        body: MethodDefinition[1512,1521] kind="method"
          key: Identifier[1512,1513] name="a"
          value: FunctionExpression[1513,1521]
            returnType: TSTypeAnnotation[1515,1518]
              typeAnnotation: TSTypeReference[1517,1518]
                typeName: Identifier[1517,1518] name="b"
            body: BlockStatement[1519,1521]
  body[44]: BlockStatement[1526,1569]
    body: ClassDeclaration[1529,1567]
      id: Identifier[1535,1536] name="A"
      body: ClassBody[1537,1567]
        body: MethodDefinition[1539,1565] kind="method"
          key: Identifier[1539,1540] name="a"
          value: FunctionExpression[1540,1565]
            typeParameters: TSTypeParameterDeclaration[1540,1543]
              params: TSTypeParameter[1541,1542]
                name: Identifier[1541,1542] name="T"
            params: Identifier[1544,1548] name="b"
              typeAnnotation: TSTypeAnnotation[1545,1548]
                typeAnnotation: TSTypeReference[1547,1548]
                  typeName: Identifier[1547,1548] name="T"
            returnType: TSTypeAnnotation[1549,1552]
              typeAnnotation: TSTypeReference[1551,1552]
                typeName: Identifier[1551,1552] name="T"
            body: BlockStatement[1553,1565]
              body: ReturnStatement[1555,1563]
                argument: Identifier[1562,1563] name="b"
  body[45]: BlockStatement[1570,1594]
    body: ClassDeclaration[1573,1592]
      id: Identifier[1579,1580] name="A"
      body: ClassBody[1581,1592]
        body: MethodDefinition[1583,1590] optional kind="method"
          key: Identifier[1583,1584] name="a"
          value: FunctionExpression[1585,1590]
            body: BlockStatement[1588,1590]
  body[46]: BlockStatement[1595,1622]
    body: ClassDeclaration[1598,1620]
      id: Identifier[1604,1605] name="A"
      body: ClassBody[1606,1620]
        body: MethodDefinition[1608,1618] optional kind="method"
          key: Identifier[1608,1609] name="a"
          value: FunctionExpression[1610,1618]
            returnType: TSTypeAnnotation[1612,1615]
              typeAnnotation: TSTypeReference[1614,1615]
                typeName: Identifier[1614,1615] name="b"
            body: BlockStatement[1616,1618]
  body[47]: BlockStatement[1623,1672]
    body: ClassDeclaration[1626,1670]
      id: Identifier[1632,1633] name="A"
      body: ClassBody[1634,1670]
        body[0]: MethodDefinition[1636,1644] kind="method"
          key: Literal[1636,1639] value="a" raw="\"a\""
          value: FunctionExpression[1639,1644]
            body: BlockStatement[1642,1644]
        body[1]: MethodDefinition[1645,1651] kind="method"
          key: Literal[1645,1646] value=1 raw="1"
          value: FunctionExpression[1646,1651]
            body: BlockStatement[1649,1651]
        body[2]: MethodDefinition[1652,1660] computed kind="method"
          key: Identifier[1653,1654] name="b"
          value: FunctionExpression[1655,1660]
            body: BlockStatement[1658,1660]
        body[3]: MethodDefinition[1661,1668] kind="method"
          key: PrivateIdentifier[1661,1663] name="c"
          value: FunctionExpression[1663,1668]
            body: BlockStatement[1666,1668]
  body[48]: BlockStatement[1673,1742]
    body: ClassDeclaration[1676,1740]
      id: Identifier[1682,1683] name="A"
      body: ClassBody[1684,1740]
        body[0]: MethodDefinition[1686,1710] kind="method"
          key: Identifier[1692,1693] name="a"
          value: FunctionExpression[1693,1710] async
            returnType: TSTypeAnnotation[1695,1707]
              typeAnnotation: TSTypeReference[1697,1707]
                typeName: Identifier[1697,1704] name="Promise"
                typeArguments: TSTypeParameterInstantiation[1704,1707]
                  params: TSTypeReference[1705,1706]
                    typeName: Identifier[1705,1706] name="b"
            body: BlockStatement[1708,1710]
        body[1]: MethodDefinition[1711,1721] kind="method"
          key: Identifier[1712,1713] name="c"
          value: FunctionExpression[1713,1721] generator
            returnType: TSTypeAnnotation[1715,1718]
              typeAnnotation: TSTypeReference[1717,1718]
                typeName: Identifier[1717,1718] name="d"
            body: BlockStatement[1719,1721]
        body[2]: MethodDefinition[1722,1738] kind="method"
          key: Identifier[1729,1730] name="e"
          value: FunctionExpression[1730,1738] generator async
            typeParameters: TSTypeParameterDeclaration[1730,1733]
              params: TSTypeParameter[1731,1732]
                name: Identifier[1731,1732] name="T"
            body: BlockStatement[1736,1738]
  body[49]: BlockStatement[1743,1829]
    body: ClassDeclaration[1746,1827]
      id: Identifier[1752,1753] name="A"
      body: ClassBody[1754,1827]
        body[0]: MethodDefinition[1756,1769] static kind="method"
          key: Identifier[1763,1764] name="a"
          value: FunctionExpression[1764,1769]
            body: BlockStatement[1767,1769]
        body[1]: MethodDefinition[1770,1789] static kind="method"
          key: Identifier[1783,1784] name="b"
          value: FunctionExpression[1784,1789] async
            body: BlockStatement[1787,1789]
        body[2]: MethodDefinition[1790,1804] static kind="method"
          key: Identifier[1798,1799] name="c"
          value: FunctionExpression[1799,1804] generator
            body: BlockStatement[1802,1804]
        body[3]: MethodDefinition[1805,1825] static kind="method"
          key: Identifier[1819,1820] name="d"
          value: FunctionExpression[1820,1825] generator async
            body: BlockStatement[1823,1825]
  body[50]: BlockStatement[1830,1941]
    body: ClassDeclaration[1833,1939]
      id: Identifier[1839,1840] name="A"
      body: ClassBody[1841,1939]
        body[0]: MethodDefinition[1843,1856] kind="method" accessibility="public"
          key: Identifier[1850,1851] name="a"
          value: FunctionExpression[1851,1856]
            body: BlockStatement[1854,1856]
        body[1]: MethodDefinition[1857,1878] static kind="method" accessibility="private"
          key: Identifier[1872,1873] name="b"
          value: FunctionExpression[1873,1878]
            body: BlockStatement[1876,1878]
        body[2]: MethodDefinition[1879,1901] kind="method" accessibility="protected"
          key: Identifier[1895,1896] name="c"
          value: FunctionExpression[1896,1901] async
            body: BlockStatement[1899,1901]
        body[3]: MethodDefinition[1902,1916] kind="method" accessibility="public"
          key: Identifier[1910,1911] name="d"
          value: FunctionExpression[1911,1916] generator
            body: BlockStatement[1914,1916]
        body[4]: MethodDefinition[1917,1937] kind="method" accessibility="public"
          key: Identifier[1931,1932] name="e"
          value: FunctionExpression[1932,1937] generator async
            body: BlockStatement[1935,1937]
  body[51]: BlockStatement[1942,1997]
    body: ClassDeclaration[1945,1995]
      id: Identifier[1951,1952] name="A"
      body: ClassBody[1953,1995]
        body[0]: MethodDefinition[1955,1978] kind="get"
          key: Identifier[1959,1960] name="a"
          value: FunctionExpression[1960,1978]
            returnType: TSTypeAnnotation[1962,1965]
              typeAnnotation: TSTypeReference[1964,1965]
                typeName: Identifier[1964,1965] name="b"
            body: BlockStatement[1966,1978]
              body: ReturnStatement[1968,1976]
                argument: Literal[1975,1976] value=1 raw="1"
        body[1]: MethodDefinition[1979,1993] kind="set"
          key: Identifier[1983,1984] name="a"
          value: FunctionExpression[1984,1993]
            params: Identifier[1985,1989] name="c"
              typeAnnotation: TSTypeAnnotation[1986,1989]
                typeAnnotation: TSTypeReference[1988,1989]
                  typeName: Identifier[1988,1989] name="d"
            body: BlockStatement[1991,1993]
  body[52]: BlockStatement[1998,2071]
    body: ClassDeclaration[2001,2069]
      id: Identifier[2007,2008] name="A"
      body: ClassBody[2009,2069]
        body[0]: MethodDefinition[2011,2041] static kind="get"
          key: Identifier[2022,2023] name="a"
          value: FunctionExpression[2023,2041]
            returnType: TSTypeAnnotation[2025,2028]
              typeAnnotation: TSTypeReference[2027,2028]
                typeName: Identifier[2027,2028] name="b"
            body: BlockStatement[2029,2041]
              body: ReturnStatement[2031,2039]
                argument: Literal[2038,2039] value=1 raw="1"
        body[1]: MethodDefinition[2042,2067] static kind="set" accessibility="public"
          key: Identifier[2060,2061] name="a"
          value: FunctionExpression[2061,2067]
            params: Identifier[2062,2063] name="c"
            body: BlockStatement[2065,2067]
  body[53]: BlockStatement[2072,2117]
    body: ClassDeclaration[2075,2115]
      id: Identifier[2081,2082] name="A"
      body: ClassBody[2083,2115]
        body[0]: MethodDefinition[2085,2092] kind="method"
          key: Identifier[2085,2086] name="a"
          value: TSEmptyBodyFunctionExpression[2086,2092]
            returnType: TSTypeAnnotation[2088,2091]
              typeAnnotation: TSTypeReference[2090,2091]
                typeName: Identifier[2090,2091] name="b"
        body[1]: MethodDefinition[2093,2104] kind="method"
          key: Identifier[2093,2094] name="a"
          value: TSEmptyBodyFunctionExpression[2094,2104]
            params: Identifier[2095,2099] name="c"
              typeAnnotation: TSTypeAnnotation[2096,2099]
                typeAnnotation: TSTypeReference[2098,2099]
                  typeName: Identifier[2098,2099] name="d"
            returnType: TSTypeAnnotation[2100,2103]
              typeAnnotation: TSTypeReference[2102,2103]
                typeName: Identifier[2102,2103] name="e"
        body[2]: MethodDefinition[2105,2113] kind="method"
          key: Identifier[2105,2106] name="a"
          value: FunctionExpression[2106,2113]
            params: Identifier[2107,2109] name="f" optional
            body: BlockStatement[2111,2113]
  body[54]: BlockStatement[2118,2190]
    body: ClassDeclaration[2121,2188]
      id: Identifier[2127,2128] name="A"
      body: ClassBody[2129,2188]
        body[0]: MethodDefinition[2131,2145] kind="constructor"
          key: Identifier[2131,2142] name="constructor"
          value: TSEmptyBodyFunctionExpression[2142,2145]
        body[1]: MethodDefinition[2146,2164] kind="constructor"
          key: Identifier[2146,2157] name="constructor"
          value: TSEmptyBodyFunctionExpression[2157,2164]
            params: Identifier[2158,2162] name="a"
              typeAnnotation: TSTypeAnnotation[2159,2162]
                typeAnnotation: TSTypeReference[2161,2162]
                  typeName: Identifier[2161,2162] name="b"
        body[2]: MethodDefinition[2165,2186] kind="constructor"
          key: Identifier[2165,2176] name="constructor"
          value: FunctionExpression[2176,2186]
            params: Identifier[2177,2182] name="a" optional
              typeAnnotation: TSTypeAnnotation[2179,2182]
                typeAnnotation: TSTypeReference[2181,2182]
                  typeName: Identifier[2181,2182] name="b"
            body: BlockStatement[2184,2186]
  body[55]: BlockStatement[2191,2232]
    body: ClassDeclaration[2194,2230]
      id: Identifier[2200,2201] name="A"
      body: ClassBody[2202,2230]
        body: MethodDefinition[2204,2228] kind="constructor"
          key: Identifier[2204,2215] name="constructor"
          value: FunctionExpression[2215,2228]
            params: Identifier[2216,2224] name="readonly"
            body: BlockStatement[2226,2228]
  body[56]: BlockStatement[2233,2273]
    body: ClassDeclaration[2236,2271]
      id: Identifier[2242,2243] name="A"
      body: ClassBody[2244,2271]
        body: MethodDefinition[2246,2269] kind="constructor" accessibility="public"
          key: Identifier[2253,2264] name="constructor"
          value: FunctionExpression[2264,2269]
            body: BlockStatement[2267,2269]
  body[57]: BlockStatement[2274,2340]
    body: ClassDeclaration[2277,2338]
      id: Identifier[2283,2284] name="A"
      body: ClassBody[2285,2338]
        body[0]: MethodDefinition[2287,2309] kind="constructor" accessibility="private"
          key: Identifier[2295,2306] name="constructor"
          value: TSEmptyBodyFunctionExpression[2306,2309]
        body[1]: MethodDefinition[2310,2336] kind="constructor" accessibility="private"
          key: Identifier[2318,2329] name="constructor"
          value: FunctionExpression[2329,2336]
            params: Identifier[2330,2332] name="a" optional
            body: BlockStatement[2334,2336]
  body[58]: BlockStatement[2341,2376]
    body: ClassDeclaration[2344,2374]
      id: Identifier[2350,2351] name="A"
      body: ClassBody[2352,2374]
        body: MethodDefinition[2354,2372] kind="constructor"
          key: Literal[2354,2367] value="constructor" raw="\"constructor\""
          value: FunctionExpression[2367,2372]
            body: BlockStatement[2370,2372]
  body[59]: BlockStatement[2377,2408]
    body: ClassDeclaration[2380,2406]
      id: Identifier[2386,2387] name="A"
      body: ClassBody[2388,2406]
        body: TSIndexSignature[2390,2404]
          parameters: Identifier[2391,2400] name="a"
            typeAnnotation: TSTypeAnnotation[2392,2400]
              typeAnnotation: TSStringKeyword[2394,2400]
          typeAnnotation: TSTypeAnnotation[2401,2404]
            typeAnnotation: TSTypeReference[2403,2404]
              typeName: Identifier[2403,2404] name="b"
  body[60]: BlockStatement[2409,2447]
    body: ClassDeclaration[2412,2445]
      id: Identifier[2418,2419] name="A"
      body: ClassBody[2420,2445]
        body: TSIndexSignature[2422,2443] static
          parameters: Identifier[2430,2439] name="a"
            typeAnnotation: TSTypeAnnotation[2431,2439]
              typeAnnotation: TSStringKeyword[2433,2439]
          typeAnnotation: TSTypeAnnotation[2440,2443]
            typeAnnotation: TSTypeReference[2442,2443]
              typeName: Identifier[2442,2443] name="b"
  body[61]: BlockStatement[2448,2520]
    body: ClassDeclaration[2451,2518]
      id: Identifier[2457,2458] name="A"
      body: ClassBody[2459,2518]
        body[0]: TSIndexSignature[2461,2485] readonly
          parameters: Identifier[2471,2480] name="a"
            typeAnnotation: TSTypeAnnotation[2472,2480]
              typeAnnotation: TSStringKeyword[2474,2480]
          typeAnnotation: TSTypeAnnotation[2481,2484]
            typeAnnotation: TSTypeReference[2483,2484]
              typeName: Identifier[2483,2484] name="b"
        body[1]: TSIndexSignature[2486,2516] static readonly
          parameters: Identifier[2503,2512] name="c"
            typeAnnotation: TSTypeAnnotation[2504,2512]
              typeAnnotation: TSNumberKeyword[2506,2512]
          typeAnnotation: TSTypeAnnotation[2513,2516]
            typeAnnotation: TSTypeReference[2515,2516]
              typeName: Identifier[2515,2516] name="d"
  body[62]: BlockStatement[2521,2573]
    body: ClassDeclaration[2524,2571]
      id: Identifier[2530,2531] name="A"
      body: ClassBody[2532,2571]
        body[0]: TSIndexSignature[2534,2549]
          parameters: Identifier[2535,2544] name="a"
            typeAnnotation: TSTypeAnnotation[2536,2544]
              typeAnnotation: TSStringKeyword[2538,2544]
          typeAnnotation: TSTypeAnnotation[2545,2548]
            typeAnnotation: TSTypeReference[2547,2548]
              typeName: Identifier[2547,2548] name="b"
        body[1]: PropertyDefinition[2550,2557] computed
          key: Identifier[2551,2552] name="c"
          typeAnnotation: TSTypeAnnotation[2553,2556]
            typeAnnotation: TSTypeReference[2555,2556]
              typeName: Identifier[2555,2556] name="d"
        body[2]: MethodDefinition[2558,2569] computed kind="method"
          key: Identifier[2559,2560] name="e"
          value: FunctionExpression[2561,2569]
            returnType: TSTypeAnnotation[2563,2566]
              typeAnnotation: TSTypeReference[2565,2566]
                typeName: Identifier[2565,2566] name="f"
            body: BlockStatement[2567,2569]
  body[63]: BlockStatement[2574,2600]
    body: ClassDeclaration[2577,2598]
      id: Identifier[2583,2584] name="A"
      body: ClassBody[2585,2598]
        body: StaticBlock[2587,2596]
  body[64]: BlockStatement[2601,2647]
    body: ClassDeclaration[2604,2645]
      id: Identifier[2610,2611] name="A"
      body: ClassBody[2612,2645]
        body: StaticBlock[2614,2643]
          body: VariableDeclaration[2623,2641] kind="let"
            declarations: VariableDeclarator[2627,2640]
              id: Identifier[2627,2631] name="a"
                typeAnnotation: TSTypeAnnotation[2628,2631]
                  typeAnnotation: TSTypeReference[2630,2631]
                    typeName: Identifier[2630,2631] name="b"
              init: TSAsExpression[2634,2640]
                expression: Identifier[2634,2635] name="c"
                typeAnnotation: TSTypeReference[2639,2640]
                  typeName: Identifier[2639,2640] name="d"
  body[65]: BlockStatement[2648,2727]
    body: ClassDeclaration[2651,2725]
      id: Identifier[2657,2658] name="A"
      body: ClassBody[2659,2725]
        body[0]: PropertyDefinition[2661,2668]
          key: Identifier[2661,2667] name="static"
        body[1]: PropertyDefinition[2669,2676]
          key: Identifier[2669,2675] name="public"
        body[2]: PropertyDefinition[2677,2685]
          key: Identifier[2677,2684] name="private"
        body[3]: PropertyDefinition[2686,2695]
          key: Identifier[2686,2694] name="readonly"
        body[4]: PropertyDefinition[2696,2704]
          key: Identifier[2696,2703] name="declare"
        body[5]: PropertyDefinition[2705,2714]
          key: Identifier[2705,2713] name="abstract"
        body[6]: PropertyDefinition[2715,2723]
          key: Identifier[2715,2723] name="override"
  body[66]: BlockStatement[2728,2822]
    body: ClassDeclaration[2731,2820]
      id: Identifier[2737,2738] name="A"
      body: ClassBody[2739,2820]
        body[0]: PropertyDefinition[2741,2752]
          key: Identifier[2741,2747] name="static"
          value: Literal[2750,2751] value=1 raw="1"
        body[1]: PropertyDefinition[2753,2764]
          key: Identifier[2753,2759] name="public"
          value: Literal[2762,2763] value=2 raw="2"
        body[2]: PropertyDefinition[2765,2778]
          key: Identifier[2765,2773] name="readonly"
          value: Literal[2776,2777] value=3 raw="3"
        body[3]: PropertyDefinition[2779,2791]
          key: Identifier[2779,2786] name="declare"
          value: Literal[2789,2790] value=4 raw="4"
        body[4]: PropertyDefinition[2792,2805]
          key: Identifier[2792,2800] name="abstract"
          value: Literal[2803,2804] value=5 raw="5"
        body[5]: PropertyDefinition[2806,2818]
          key: Identifier[2806,2814] name="override"
          value: Literal[2817,2818] value=6 raw="6"
  body[67]: BlockStatement[2823,2911]
    body: ClassDeclaration[2826,2909]
      id: Identifier[2832,2833] name="A"
      body: ClassBody[2834,2909]
        body[0]: PropertyDefinition[2836,2846]
          key: Identifier[2836,2842] name="static"
          typeAnnotation: TSTypeAnnotation[2842,2845]
            typeAnnotation: TSTypeReference[2844,2845]
              typeName: Identifier[2844,2845] name="a"
        body[1]: PropertyDefinition[2847,2857]
          key: Identifier[2847,2853] name="public"
          typeAnnotation: TSTypeAnnotation[2853,2856]
            typeAnnotation: TSTypeReference[2855,2856]
              typeName: Identifier[2855,2856] name="b"
        body[2]: PropertyDefinition[2858,2870]
          key: Identifier[2858,2866] name="readonly"
          typeAnnotation: TSTypeAnnotation[2866,2869]
            typeAnnotation: TSTypeReference[2868,2869]
              typeName: Identifier[2868,2869] name="c"
        body[3]: PropertyDefinition[2871,2882]
          key: Identifier[2871,2878] name="declare"
          typeAnnotation: TSTypeAnnotation[2878,2881]
            typeAnnotation: TSTypeReference[2880,2881]
              typeName: Identifier[2880,2881] name="d"
        body[4]: PropertyDefinition[2883,2895]
          key: Identifier[2883,2891] name="abstract"
          typeAnnotation: TSTypeAnnotation[2891,2894]
            typeAnnotation: TSTypeReference[2893,2894]
              typeName: Identifier[2893,2894] name="e"
        body[5]: PropertyDefinition[2896,2907]
          key: Identifier[2896,2904] name="override"
          typeAnnotation: TSTypeAnnotation[2904,2907]
            typeAnnotation: TSTypeReference[2906,2907]
              typeName: Identifier[2906,2907] name="f"
  body[68]: BlockStatement[2912,3007]
    body: ClassDeclaration[2915,3005]
      id: Identifier[2921,2922] name="A"
      body: ClassBody[2923,3005]
        body[0]: MethodDefinition[2925,2936] kind="method"
          key: Identifier[2925,2931] name="static"
          value: FunctionExpression[2931,2936]
            body: BlockStatement[2934,2936]
        body[1]: MethodDefinition[2937,2948] kind="method"
          key: Identifier[2937,2943] name="public"
          value: FunctionExpression[2943,2948]
            body: BlockStatement[2946,2948]
        body[2]: MethodDefinition[2949,2962] kind="method"
          key: Identifier[2949,2957] name="readonly"
          value: FunctionExpression[2957,2962]
            body: BlockStatement[2960,2962]
        body[3]: MethodDefinition[2963,2975] kind="method"
          key: Identifier[2963,2970] name="declare"
          value: FunctionExpression[2970,2975]
            body: BlockStatement[2973,2975]
        body[4]: MethodDefinition[2976,2989] kind="method"
          key: Identifier[2976,2984] name="abstract"
          value: FunctionExpression[2984,2989]
            body: BlockStatement[2987,2989]
        body[5]: MethodDefinition[2990,3003] kind="method"
          key: Identifier[2990,2998] name="override"
          value: FunctionExpression[2998,3003]
            body: BlockStatement[3001,3003]
  body[69]: BlockStatement[3008,3109]
    body: ClassDeclaration[3011,3107]
      id: Identifier[3017,3018] name="A"
      body: ClassBody[3019,3107]
        body[0]: MethodDefinition[3021,3035] kind="method"
          key: Identifier[3021,3027] name="static"
          value: FunctionExpression[3027,3035]
            typeParameters: TSTypeParameterDeclaration[3027,3030]
              params: TSTypeParameter[3028,3029]
                name: Identifier[3028,3029] name="T"
            body: BlockStatement[3033,3035]
        body[1]: MethodDefinition[3036,3050] kind="method"
          key: Identifier[3036,3042] name="public"
          value: FunctionExpression[3042,3050]
            typeParameters: TSTypeParameterDeclaration[3042,3045]
              params: TSTypeParameter[3043,3044]
                name: Identifier[3043,3044] name="T"
            body: BlockStatement[3048,3050]
        body[2]: MethodDefinition[3051,3067] kind="method"
          key: Identifier[3051,3059] name="readonly"
          value: FunctionExpression[3059,3067]
            typeParameters: TSTypeParameterDeclaration[3059,3062]
              params: TSTypeParameter[3060,3061]
                name: Identifier[3060,3061] name="T"
            body: BlockStatement[3065,3067]
        body[3]: MethodDefinition[3068,3079] kind="method"
          key: Identifier[3068,3071] name="get"
          value: FunctionExpression[3071,3079]
            typeParameters: TSTypeParameterDeclaration[3071,3074]
              params: TSTypeParameter[3072,3073]
                name: Identifier[3072,3073] name="T"
            body: BlockStatement[3077,3079]
        body[4]: MethodDefinition[3080,3091] kind="method"
          key: Identifier[3080,3083] name="set"
          value: FunctionExpression[3083,3091]
            typeParameters: TSTypeParameterDeclaration[3083,3086]
              params: TSTypeParameter[3084,3085]
                name: Identifier[3084,3085] name="T"
            body: BlockStatement[3089,3091]
        body[5]: MethodDefinition[3092,3105] kind="method"
          key: Identifier[3092,3097] name="async"
          value: FunctionExpression[3097,3105]
            typeParameters: TSTypeParameterDeclaration[3097,3100]
              params: TSTypeParameter[3098,3099]
                name: Identifier[3098,3099] name="T"
            body: BlockStatement[3103,3105]
  body[70]: BlockStatement[3110,3180]
    body: ClassDeclaration[3113,3178]
      id: Identifier[3119,3120] name="A"
      body: ClassBody[3121,3178]
        body[0]: PropertyDefinition[3123,3134] optional
          key: Identifier[3123,3129] name="static"
          typeAnnotation: TSTypeAnnotation[3130,3133]
            typeAnnotation: TSTypeReference[3132,3133]
              typeName: Identifier[3132,3133] name="a"
        body[1]: PropertyDefinition[3135,3148] optional
          key: Identifier[3135,3143] name="readonly"
          typeAnnotation: TSTypeAnnotation[3144,3147]
            typeAnnotation: TSTypeReference[3146,3147]
              typeName: Identifier[3146,3147] name="b"
        body[2]: PropertyDefinition[3149,3157] optional
          key: Identifier[3149,3152] name="get"
          typeAnnotation: TSTypeAnnotation[3153,3156]
            typeAnnotation: TSTypeReference[3155,3156]
              typeName: Identifier[3155,3156] name="c"
        body[3]: PropertyDefinition[3158,3166] optional
          key: Identifier[3158,3161] name="set"
          typeAnnotation: TSTypeAnnotation[3162,3165]
            typeAnnotation: TSTypeReference[3164,3165]
              typeName: Identifier[3164,3165] name="d"
        body[4]: PropertyDefinition[3167,3176] optional
          key: Identifier[3167,3172] name="async"
          typeAnnotation: TSTypeAnnotation[3173,3176]
            typeAnnotation: TSTypeReference[3175,3176]
              typeName: Identifier[3175,3176] name="e"
  body[71]: BlockStatement[3181,3242]
    body: ClassDeclaration[3184,3240]
      id: Identifier[3190,3191] name="A"
      body: ClassBody[3192,3240]
        body[0]: PropertyDefinition[3194,3205] definite
          key: Identifier[3194,3200] name="static"
          typeAnnotation: TSTypeAnnotation[3201,3204]
            typeAnnotation: TSTypeReference[3203,3204]
              typeName: Identifier[3203,3204] name="a"
        body[1]: PropertyDefinition[3206,3219] definite
          key: Identifier[3206,3214] name="readonly"
          typeAnnotation: TSTypeAnnotation[3215,3218]
            typeAnnotation: TSTypeReference[3217,3218]
              typeName: Identifier[3217,3218] name="b"
        body[2]: PropertyDefinition[3220,3228] definite
          key: Identifier[3220,3223] name="get"
          typeAnnotation: TSTypeAnnotation[3224,3227]
            typeAnnotation: TSTypeReference[3226,3227]
              typeName: Identifier[3226,3227] name="c"
        body[3]: PropertyDefinition[3229,3238] definite
          key: Identifier[3229,3234] name="async"
          typeAnnotation: TSTypeAnnotation[3235,3238]
            typeAnnotation: TSTypeReference[3237,3238]
              typeName: Identifier[3237,3238] name="d"
  body[72]: BlockStatement[3243,3339]
    body: ClassDeclaration[3246,3337]
      id: Identifier[3252,3253] name="A"
      body: ClassBody[3254,3337]
        body[0]: PropertyDefinition[3256,3270] static
          key: Identifier[3263,3269] name="static"
        body[1]: PropertyDefinition[3271,3287] static
          key: Identifier[3278,3286] name="readonly"
        body[2]: PropertyDefinition[3288,3302] static
          key: Identifier[3295,3301] name="public"
        body[3]: PropertyDefinition[3303,3317] accessibility="public"
          key: Identifier[3310,3316] name="public"
        body[4]: PropertyDefinition[3318,3335] readonly
          key: Identifier[3327,3335] name="readonly"
  body[73]: BlockStatement[3340,3410]
    body: ClassDeclaration[3343,3408]
      id: Identifier[3349,3350] name="A"
      body: ClassBody[3351,3408]
        body[0]: PropertyDefinition[3353,3357]
          key: Identifier[3353,3356] name="get"
        body[1]: PropertyDefinition[3358,3362]
          key: Identifier[3358,3361] name="set"
        body[2]: PropertyDefinition[3363,3369]
          key: Identifier[3363,3368] name="async"
        body[3]: PropertyDefinition[3370,3381] static
          key: Identifier[3377,3380] name="get"
        body[4]: PropertyDefinition[3382,3393] static
          key: Identifier[3389,3392] name="set"
        body[5]: PropertyDefinition[3394,3406] static
          key: Identifier[3401,3406] name="async"
  body[74]: BlockStatement[3411,3439]
    body: ClassDeclaration[3414,3437]
      id: Identifier[3420,3421] name="A"
      body: ClassBody[3422,3437]
        body: MethodDefinition[3424,3435] kind="get"
          key: Identifier[3429,3430] name="a"
          value: FunctionExpression[3430,3435]
            body: BlockStatement[3433,3435]
  body[75]: BlockStatement[3440,3468]
    body: ClassDeclaration[3443,3466]
      id: Identifier[3449,3450] name="A"
      body: ClassBody[3451,3466]
        body[0]: PropertyDefinition[3453,3461]
          key: Identifier[3453,3461] name="readonly"
        body[1]: PropertyDefinition[3463,3464]
          key: Identifier[3463,3464] name="a"
  body[76]: BlockStatement[3469,3495]
    body: ClassDeclaration[3472,3493]
      id: Identifier[3478,3479] name="A"
      body: ClassBody[3480,3493]
        body[0]: PropertyDefinition[3482,3488]
          key: Identifier[3482,3488] name="public"
        body[1]: PropertyDefinition[3490,3491]
          key: Identifier[3490,3491] name="a"
  body[77]: BlockStatement[3496,3522]
    body: ClassDeclaration[3499,3520]
      id: Identifier[3505,3506] name="A"
      body: ClassBody[3507,3520]
        body: PropertyDefinition[3509,3518] static
          key: Identifier[3517,3518] name="a"
  body[78]: BlockStatement[3523,3550]
    body: ClassDeclaration[3526,3548]
      id: Identifier[3532,3533] name="A"
      body: ClassBody[3534,3548]
        body[0]: PropertyDefinition[3536,3543]
          key: Identifier[3536,3543] name="declare"
        body[1]: PropertyDefinition[3545,3546]
          key: Identifier[3545,3546] name="a"
  body[79]: BlockStatement[3551,3572]
    body: ClassDeclaration[3554,3570]
      id: Identifier[3560,3561] name="A"
      body: ClassBody[3562,3570]
        body[0]: PropertyDefinition[3564,3565]
          key: Identifier[3564,3565] name="a"
        body[1]: PropertyDefinition[3567,3568]
          key: Identifier[3567,3568] name="b"
  body[80]: BlockStatement[3573,3600]
    body: ClassDeclaration[3576,3598]
      id: Identifier[3582,3583] name="A"
      body: ClassBody[3584,3598]
        body[0]: PropertyDefinition[3586,3590]
          key: Identifier[3586,3587] name="a"
          typeAnnotation: TSTypeAnnotation[3587,3590]
            typeAnnotation: TSTypeReference[3589,3590]
              typeName: Identifier[3589,3590] name="b"
        body[1]: PropertyDefinition[3592,3596]
          key: Identifier[3592,3593] name="c"
          typeAnnotation: TSTypeAnnotation[3593,3596]
            typeAnnotation: TSTypeReference[3595,3596]
              typeName: Identifier[3595,3596] name="d"
  body[81]: BlockStatement[3601,3627]
    body: ClassDeclaration[3604,3625]
      id: Identifier[3610,3611] name="A"
      body: ClassBody[3612,3625]
        body[0]: PropertyDefinition[3614,3618]
          key: Identifier[3614,3615] name="a"
          typeAnnotation: TSTypeAnnotation[3615,3618]
            typeAnnotation: TSTypeReference[3617,3618]
              typeName: Identifier[3617,3618] name="b"
        body[1]: PropertyDefinition[3620,3623] computed
          key: Identifier[3621,3622] name="c"
  body[82]: BlockStatement[3628,3658]
    body: ClassDeclaration[3631,3656]
      id: Identifier[3637,3638] name="A"
      body: ClassBody[3639,3656]
        body[0]: PropertyDefinition[3641,3645]
          key: Identifier[3641,3642] name="a"
          typeAnnotation: TSTypeAnnotation[3642,3645]
            typeAnnotation: TSTypeReference[3644,3645]
              typeName: Identifier[3644,3645] name="b"
        body[1]: MethodDefinition[3647,3654] kind="method"
          key: Identifier[3648,3649] name="c"
          value: FunctionExpression[3649,3654] generator
            body: BlockStatement[3652,3654]
  body[83]: BlockStatement[3659,3687]
    body: ClassDeclaration[3662,3685]
      id: Identifier[3668,3669] name="A"
      body: ClassBody[3670,3685]
        body[0]: PropertyDefinition[3672,3673]
          key: Identifier[3672,3673] name="a"
        body[1]: PropertyDefinition[3675,3683] computed
          key: Literal[3676,3679] value="b" raw="\"b\""
          typeAnnotation: TSTypeAnnotation[3680,3683]
            typeAnnotation: TSTypeReference[3682,3683]
              typeName: Identifier[3682,3683] name="c"
  body[84]: BlockStatement[3688,3721]
    body: ClassDeclaration[3691,3719]
      id: Identifier[3697,3698] name="A"
      body: ClassBody[3699,3719]
        body[0]: PropertyDefinition[3701,3711]
          key: Identifier[3701,3702] name="a"
          typeAnnotation: TSTypeAnnotation[3702,3710]
            typeAnnotation: TSStringKeyword[3704,3710]
        body[1]: PropertyDefinition[3716,3717]
          key: Identifier[3716,3717] name="b"
  body[85]: BlockStatement[3722,3787]
    body: ClassDeclaration[3725,3785]
      id: Identifier[3731,3732] name="A"
      body: ClassBody[3733,3785]
        body[0]: PropertyDefinition[3735,3738]
          key: Identifier[3735,3737] name="in"
        body[1]: PropertyDefinition[3739,3750]
          key: Identifier[3739,3749] name="instanceof"
        body[2]: PropertyDefinition[3751,3756]
          key: Identifier[3751,3755] name="type"
        body[3]: PropertyDefinition[3757,3760]
          key: Identifier[3757,3759] name="of"
        body[4]: PropertyDefinition[3761,3764]
          key: Identifier[3761,3763] name="as"
        body[5]: PropertyDefinition[3765,3768]
          key: Identifier[3765,3767] name="is"
        body[6]: PropertyDefinition[3769,3773]
          key: Identifier[3769,3772] name="new"
        body[7]: PropertyDefinition[3774,3780]
          key: Identifier[3774,3779] name="class"
        body[8]: PropertyDefinition[3781,3783]
          key: Identifier[3781,3783] name="if"
  body[86]: BlockStatement[3788,3821]
    body[0]: ClassDeclaration[3791,3808]
      id: Identifier[3797,3798] name="A"
      body: ClassBody[3799,3808]
        body: PropertyDefinition[3801,3806]
          key: Identifier[3801,3802] name="a"
          typeAnnotation: TSTypeAnnotation[3802,3805]
            typeAnnotation: TSTypeReference[3804,3805]
              typeName: Identifier[3804,3805] name="b"
    body[1]: ClassDeclaration[3809,3819]
      id: Identifier[3815,3816] name="C"
      body: ClassBody[3817,3819]
  body[87]: BlockStatement[3822,3883]
    body: ClassDeclaration[3825,3881]
      id: Identifier[3831,3832] name="A"
      body: ClassBody[3833,3881]
        body[0]: PropertyDefinition[3835,3854]
          key: Identifier[3835,3836] name="a"
          value: ArrowFunctionExpression[3839,3853] expression
            params: Identifier[3840,3844] name="b"
              typeAnnotation: TSTypeAnnotation[3841,3844]
                typeAnnotation: TSTypeReference[3843,3844]
                  typeName: Identifier[3843,3844] name="c"
            returnType: TSTypeAnnotation[3845,3848]
              typeAnnotation: TSTypeReference[3847,3848]
                typeName: Identifier[3847,3848] name="d"
            body: Identifier[3852,3853] name="e"
        body[1]: PropertyDefinition[3855,3879]
          key: Identifier[3855,3856] name="f"
          value: ArrowFunctionExpression[3859,3879] expression async
            typeParameters: TSTypeParameterDeclaration[3865,3868]
              params: TSTypeParameter[3866,3867]
                name: Identifier[3866,3867] name="T"
            params: Identifier[3869,3873] name="g"
              typeAnnotation: TSTypeAnnotation[3870,3873]
                typeAnnotation: TSTypeReference[3872,3873]
                  typeName: Identifier[3872,3873] name="T"
            body: Identifier[3878,3879] name="g"
  body[88]: BlockStatement[3884,3921]
    body: ClassDeclaration[3887,3919]
      id: Identifier[3893,3894] name="A"
      body: ClassBody[3895,3919]
        body: PropertyDefinition[3897,3917]
          key: Identifier[3897,3898] name="a"
          typeAnnotation: TSTypeAnnotation[3898,3907]
            typeAnnotation: TSFunctionType[3900,3907]
              returnType: TSTypeAnnotation[3903,3907]
                typeAnnotation: TSTypeReference[3906,3907]
                  typeName: Identifier[3906,3907] name="b"
          value: ArrowFunctionExpression[3910,3917] expression
            body: Identifier[3916,3917] name="c"
  body[89]: BlockStatement[3922,3955]
    body: ClassDeclaration[3925,3953]
      id: Identifier[3931,3932] name="A"
      body: ClassBody[3933,3953]
        body: PropertyDefinition[3935,3951]
          key: Identifier[3935,3936] name="a"
          typeAnnotation: TSTypeAnnotation[3936,3946]
            typeAnnotation: TSTypeLiteral[3938,3946]
              members: TSPropertySignature[3940,3944]
                key: Identifier[3940,3941] name="b"
                typeAnnotation: TSTypeAnnotation[3941,3944]
                  typeAnnotation: TSTypeReference[3943,3944]
                    typeName: Identifier[3943,3944] name="c"
          value: ObjectExpression[3949,3951]
  body[90]: BlockStatement[3956,4018]
    body: ClassDeclaration[3959,4016]
      id: Identifier[3965,3966] name="A"
      body: ClassBody[3967,4016]
        body[0]: PropertyDefinition[3969,3976] definite
          key: PrivateIdentifier[3969,3971] name="a"
          typeAnnotation: TSTypeAnnotation[3972,3975]
            typeAnnotation: TSTypeReference[3974,3975]
              typeName: Identifier[3974,3975] name="b"
        body[1]: PropertyDefinition[3977,3993] readonly
          key: PrivateIdentifier[3986,3988] name="c"
          value: Literal[3991,3992] value=1 raw="1"
        body[2]: PropertyDefinition[3994,4004] static
          key: PrivateIdentifier[4001,4003] name="d"
        body[3]: PropertyDefinition[4005,4014] declare
          key: Identifier[4013,4014] name="e"
  body[91]: BlockStatement[4019,4091]
    body: ClassDeclaration[4022,4089]
      id: Identifier[4028,4029] name="A"
      body: ClassBody[4030,4089]
        body[0]: PropertyDefinition[4032,4045] static
          key: Identifier[4039,4044] name="async"
        body[1]: MethodDefinition[4046,4065] static kind="method"
          key: Identifier[4059,4060] name="a"
          value: FunctionExpression[4060,4065] async
            body: BlockStatement[4063,4065]
        body[2]: PropertyDefinition[4066,4087] static readonly
          key: Identifier[4082,4087] name="async"
  body[92]: BlockStatement[4092,4199]
    body: ClassDeclaration[4095,4197]
      id: Identifier[4101,4102] name="A"
      typeParameters: TSTypeParameterDeclaration[4102,4105]
        params: TSTypeParameter[4103,4104]
          name: Identifier[4103,4104] name="T"
      body: ClassBody[4106,4197]
        body[0]: PropertyDefinition[4108,4113]
          key: Identifier[4108,4109] name="a"
          typeAnnotation: TSTypeAnnotation[4109,4112]
            typeAnnotation: TSTypeReference[4111,4112]
              typeName: Identifier[4111,4112] name="T"
        body[1]: MethodDefinition[4114,4143] kind="method"
          key: Identifier[4114,4115] name="b"
          value: FunctionExpression[4115,4143]
            params: Identifier[4116,4120] name="c"
              typeAnnotation: TSTypeAnnotation[4117,4120]
                typeAnnotation: TSTypeReference[4119,4120]
                  typeName: Identifier[4119,4120] name="T"
            returnType: TSTypeAnnotation[4121,4127]
              typeAnnotation: TSThisType[4123,4127]
            body: BlockStatement[4128,4143]
              body: ReturnStatement[4130,4141]
                argument: ThisExpression[4137,4141]
        body[2]: MethodDefinition[4144,4174] kind="method"
          key: Identifier[4144,4145] name="d"
          value: FunctionExpression[4145,4174]
            returnType: TSTypeAnnotation[4147,4158]
              typeAnnotation: TSTypePredicate[4149,4158]
                parameterName: TSThisType[4149,4153]
                typeAnnotation: TSTypeAnnotation[4157,4158]
                  typeAnnotation: TSTypeReference[4157,4158]
                    typeName: Identifier[4157,4158] name="e"
            body: BlockStatement[4159,4174]
              body: ReturnStatement[4161,4172]
                argument: Literal[4168,4172] value=true raw="true"
        body[3]: MethodDefinition[4175,4195] kind="method"
          key: Identifier[4175,4176] name="f"
          value: FunctionExpression[4176,4195]
            returnType: TSTypeAnnotation[4178,4192]
              typeAnnotation: TSTypePredicate[4180,4192] asserts
                parameterName: TSThisType[4188,4192]
            body: BlockStatement[4193,4195]
  body[93]: BlockStatement[4200,4230]
    body: ClassDeclaration[4203,4228]
      id: Identifier[4209,4210] name="A"
      body: ClassBody[4211,4228]
        body: MethodDefinition[4213,4226] kind="method"
          key: Identifier[4213,4214] name="m"
          value: FunctionExpression[4214,4226]
            params: Identifier[4215,4222] name="this"
              typeAnnotation: TSTypeAnnotation[4219,4222]
                typeAnnotation: TSTypeReference[4221,4222]
                  typeName: Identifier[4221,4222] name="A"
            body: BlockStatement[4224,4226]
  body[94]: BlockStatement[4231,4289]
    body: ClassDeclaration[4234,4287]
      id: Identifier[4240,4241] name="A"
      body: ClassBody[4242,4287]
        body[0]: PropertyDefinition[4244,4257] declare
          key: Identifier[4252,4253] name="a"
          typeAnnotation: TSTypeAnnotation[4253,4256]
            typeAnnotation: TSTypeReference[4255,4256]
              typeName: Identifier[4255,4256] name="b"
        body[1]: PropertyDefinition[4258,4270] declare
          key: Literal[4266,4269] value="c" raw="\"c\""
        body[2]: PropertyDefinition[4271,4285] computed declare
          key: Identifier[4280,4281] name="d"
          typeAnnotation: TSTypeAnnotation[4282,4285]
            typeAnnotation: TSTypeReference[4284,4285]
              typeName: Identifier[4284,4285] name="e"
  body[95]: ClassDeclaration[4290,4402] declare
    id: Identifier[4304,4305] name="A"
    body: ClassBody[4306,4402]
      body[0]: MethodDefinition[4308,4315] kind="method"
        key: Identifier[4308,4309] name="a"
        value: TSEmptyBodyFunctionExpression[4309,4315]
          returnType: TSTypeAnnotation[4311,4314]
            typeAnnotation: TSTypeReference[4313,4314]
              typeName: Identifier[4313,4314] name="b"
      body[1]: PropertyDefinition[4316,4318]
        key: Identifier[4316,4317] name="c"
      body[2]: MethodDefinition[4319,4337] kind="constructor"
        key: Identifier[4319,4330] name="constructor"
        value: TSEmptyBodyFunctionExpression[4330,4337]
          params: Identifier[4331,4335] name="d"
            typeAnnotation: TSTypeAnnotation[4332,4335]
              typeAnnotation: TSTypeReference[4334,4335]
                typeName: Identifier[4334,4335] name="e"
      body[3]: MethodDefinition[4338,4352] static kind="method"
        key: Identifier[4345,4346] name="f"
        value: TSEmptyBodyFunctionExpression[4346,4352]
          returnType: TSTypeAnnotation[4348,4351]
            typeAnnotation: TSTypeReference[4350,4351]
              typeName: Identifier[4350,4351] name="g"
      body[4]: MethodDefinition[4353,4364] kind="get"
        key: Identifier[4357,4358] name="h"
        value: TSEmptyBodyFunctionExpression[4358,4364]
          returnType: TSTypeAnnotation[4360,4363]
            typeAnnotation: TSTypeReference[4362,4363]
              typeName: Identifier[4362,4363] name="i"
      body[5]: MethodDefinition[4365,4374] kind="set"
        key: Identifier[4369,4370] name="h"
        value: TSEmptyBodyFunctionExpression[4370,4374]
          params: Identifier[4371,4372] name="j"
      body[6]: PropertyDefinition[4375,4385] accessibility="private"
        key: Identifier[4383,4384] name="k"
      body[7]: TSIndexSignature[4386,4400]
        parameters: Identifier[4387,4396] name="l"
          typeAnnotation: TSTypeAnnotation[4388,4396]
            typeAnnotation: TSStringKeyword[4390,4396]
        typeAnnotation: TSTypeAnnotation[4397,4400]
          typeAnnotation: TSTypeReference[4399,4400]
            typeName: Identifier[4399,4400] name="m"
  body[96]: ClassDeclaration[4403,4436] declare
    id: Identifier[4417,4418] name="A"
    body: ClassBody[4419,4436]
      body[0]: MethodDefinition[4421,4427] kind="method"
        key: Identifier[4421,4422] name="a"
        value: TSEmptyBodyFunctionExpression[4422,4427]
          returnType: TSTypeAnnotation[4424,4427]
            typeAnnotation: TSTypeReference[4426,4427]
              typeName: Identifier[4426,4427] name="b"
      body[1]: MethodDefinition[4428,4434] kind="method"
        key: Identifier[4428,4429] name="c"
        value: TSEmptyBodyFunctionExpression[4429,4434]
          returnType: TSTypeAnnotation[4431,4434]
            typeAnnotation: TSTypeReference[4433,4434]
              typeName: Identifier[4433,4434] name="d"
  body[97]: ClassDeclaration[4437,4484] declare
    id: Identifier[4451,4452] name="A"
    typeParameters: TSTypeParameterDeclaration[4452,4455]
      params: TSTypeParameter[4453,4454]
        name: Identifier[4453,4454] name="T"
    superClass: Identifier[4464,4465] name="B"
    superTypeArguments: TSTypeParameterInstantiation[4465,4468]
      params: TSTypeReference[4466,4467]
        typeName: Identifier[4466,4467] name="T"
    implements: TSClassImplements[4480,4481]
      expression: Identifier[4480,4481] name="C"
    body: ClassBody[4482,4484]
  body[98]: BlockStatement[4485,4534]
    body: ClassDeclaration[4488,4532]
      id: Identifier[4494,4495] name="A"
      body: ClassBody[4496,4532]
        body: MethodDefinition[4498,4530] kind="method"
          key: Identifier[4498,4499] name="a"
          value: FunctionExpression[4499,4530]
            body: BlockStatement[4502,4530]
              body[0]: ExpressionStatement[4504,4518]
                expression: CallExpression[4504,4517]
                  callee: MemberExpression[4504,4511]
                    object: Super[4504,4509]
                    property: Identifier[4510,4511] name="b"
                  typeArguments: TSTypeParameterInstantiation[4511,4514]
                    params: TSTypeReference[4512,4513]
                      typeName: Identifier[4512,4513] name="c"
                  arguments: Identifier[4515,4516] name="d"
              body[1]: ExpressionStatement[4519,4528]
                expression: TSNonNullExpression[4519,4527]
                  expression: MemberExpression[4519,4526]
                    object: Super[4519,4524]
                    property: Identifier[4525,4526] name="e"
  body[99]: BlockStatement[4535,4574]
    body: ClassDeclaration[4538,4572]
      id: Identifier[4544,4545] name="A"
      body: ClassBody[4546,4572]
        body[0]: PropertyDefinition[4548,4561] accessibility="public"
          key: Identifier[4555,4556] name="a"
          value: Literal[4559,4560] value=1 raw="1"
        body[1]: MethodDefinition[4562,4568] kind="method"
          key: Identifier[4562,4563] name="b"
          value: FunctionExpression[4563,4568]
            body: BlockStatement[4566,4568]
  body[100]: BlockStatement[4575,4601]
    body: ClassDeclaration[4578,4599]
      id: Identifier[4584,4585] name="A"
      body: ClassBody[4586,4599]
        body: PropertyDefinition[4588,4597]
          key: Identifier[4588,4596] name="accessor"
  body[101]: BlockStatement[4602,4646]
    body: ClassDeclaration[4605,4644]
      id: Identifier[4611,4612] name="A"
      body: ClassBody[4613,4644]
        body[0]: PropertyDefinition[4615,4628]
          key: Identifier[4615,4623] name="accessor"
          value: Literal[4626,4627] value=1 raw="1"
        body[1]: MethodDefinition[4629,4642] kind="method"
          key: Identifier[4629,4637] name="accessor"
          value: FunctionExpression[4637,4642]
            body: BlockStatement[4640,4642]
  body[102]: BlockStatement[4647,4675]
    body: ClassDeclaration[4650,4673]
      id: Identifier[4656,4657] name="A"
      body: ClassBody[4658,4673]
        body: PropertyDefinition[4660,4671]
          key: Identifier[4660,4668] name="accessor"
          typeAnnotation: TSTypeAnnotation[4668,4671]
            typeAnnotation: TSTypeReference[4670,4671]
              typeName: Identifier[4670,4671] name="a"
```

## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] }[9,10] {[11,12] class[14,19] name[20,21] {[25,26] }[26,27] }[28,29] {[30,31] class[33,38] name[39,40] {[58,59] }[59,60] }[61,62] {[63,64] class[66,71] name[72,73] {[97,98] }[98,99] }[100,101] {[102,103] class[105,110] name[111,112] {[122,123] }[123,124] }[125,126] {[127,128] class[130,135] name[136,137] extends[138,145] name[146,147] {[148,149] }[149,150] }[151,152] {[153,154] class[156,161] name[162,163] extends[164,171] name[172,173] {[177,178] }[178,179] }[180,181] {[182,183] class[185,190] name[191,192] extends[193,200] name[201,202] .[202,203] name[203,204] {[208,209] }[209,210] }[211,212] {[213,214] class[216,221] name[222,223] extends[224,231] ([232,233] name[233,234] )[239,240] {[241,242] }[242,243] }[244,245] {[246,247] class[249,254] name[255,256] extends[257,264] name[265,266] ([266,267] )[267,268] {[272,273] }[273,274] }[275,276] {[277,278] class[280,285] name[286,287] extends[288,295] name[296,297] ([300,301] )[301,302] {[303,304] }[304,305] }[306,307] {[308,309] class[311,316] name[317,318] extends[319,326] name[327,328] ([331,332] )[332,333] {[337,338] }[338,339] }[340,341] {[342,343] class[345,350] name[351,352] extends[353,360] name[361,362] ([365,366] name[366,367] )[367,368] {[369,370] }[370,371] }[372,373] {[374,375] class[377,382] name[383,384] {[398,399] }[399,400] }[401,402] {[403,404] class[406,411] name[412,413] {[435,436] }[436,437] }[438,439] {[440,441] class[443,448] name[449,450] extends[451,458] name[459,460] {[474,475] }[475,476] }[477,478] {[479,480] class[482,487] name[488,489] extends[493,500] name[501,502] {[525,526] }[526,527] }[528,529] name[530,533] name[534,535] =[536,537] class[538,543] {[544,545] }[545,546] ;[546,547] {[548,549] name[551,554] name[555,556] =[557,558] class[559,564] {[568,569] }[569,570] ;[570,571] }[572,573] {[574,575] name[577,580] name[581,582] =[583,584] class[585,590] {[604,605] }[605,606] ;[606,607] }[608,609] {[610,611] name[613,616] name[617,618] =[619,620] class[621,626] name[627,628] {[645,646] }[646,647] ;[647,648] }[649,650] {[651,652] name[654,657] name[658,659] =[660,661] class[662,667] extends[668,675] name[676,677] {[681,682] }[682,683] ;[683,684] }[685,686] {[687,688] class[699,704] name[705,706] {[707,708] }[708,709] }[710,711] {[712,713] class[724,729] name[730,731] extends[735,742] name[743,744] {[745,746] }[746,747] }[748,749] ;[750,751] ;[769,770] {[797,798] name[800,808] class[810,815] name[816,817] {[818,819] }[819,820] }[821,822] {[823,824] class[826,831] name[832,833] {[834,835] name[836,837] ;[837,838] }[839,840] }[841,842] {[843,844] class[846,851] name[852,853] {[854,855] name[856,857] }[861,862] }[863,864] {[865,866] class[868,873] name[874,875] {[876,877] name[878,879] =[883,884] name[885,886] }[887,888] }[889,890] {[891,892] class[894,899] name[900,901] {[902,903] name[904,905] =[906,907] name[908,909] }[915,916] }[917,918] {[919,920] class[922,927] name[928,929] {[930,931] name[932,933] }[938,939] }[940,941] {[942,943] class[945,950] name[951,952] {[953,954] name[955,956] ;[957,958] }[959,960] }[961,962] {[963,964] class[966,971] name[972,973] {[974,975] name[976,977] }[982,983] }[984,985] {[986,987] class[989,994] name[995,996] {[997,998] string[999,1002|1000,1001]="a" ;[1005,1006] num[1007,1008] ;[1011,1012] [[1013,1014] name[1014,1015] ][1015,1016] ;[1019,1020] privateId[1021,1023|1022,1023]="f" ;[1026,1027] privateId[1028,1030|1029,1030]="h" }[1035,1036] }[1037,1038] {[1039,1040] class[1042,1047] name[1048,1049] {[1050,1051] name[1052,1058] name[1059,1060] }[1064,1065] }[1066,1067] {[1068,1069] class[1071,1076] name[1077,1078] {[1079,1080] ;[1081,1082] name[1090,1091] }[1095,1096] }[1097,1098] {[1099,1100] class[1102,1107] name[1108,1109] {[1110,1111] ;[1112,1113] name[1119,1120] ;[1120,1121] ;[1122,1123] name[1130,1131] ;[1131,1132] ;[1133,1134] name[1143,1144] }[1145,1146] }[1147,1148] {[1149,1150] class[1152,1157] name[1158,1159] {[1160,1161] ;[1162,1163] name[1178,1179] ;[1179,1180] ;[1181,1182] name[1189,1195] name[1205,1206] =[1210,1211] name[1212,1213] }[1214,1215] }[1216,1217] {[1218,1219] class[1221,1226] name[1227,1228] {[1229,1230] ;[1231,1232] }[1244,1245] }[1246,1247] {[1248,1249] class[1260,1265] name[1266,1267] {[1268,1269] ;[1270,1271] ;[1282,1283] ;[1297,1298] ;[1318,1319] ;[1337,1338] }[1370,1371] }[1372,1373] {[1374,1375] class[1386,1391] name[1392,1393] {[1394,1395] ;[1396,1397] ;[1413,1414] ;[1431,1432] ;[1452,1453] }[1471,1472] }[1473,1474] {[1475,1476] class[1478,1483] name[1484,1485] {[1486,1487] name[1488,1489] ([1489,1490] )[1490,1491] {[1492,1493] }[1493,1494] }[1495,1496] }[1497,1498] {[1499,1500] class[1502,1507] name[1508,1509] {[1510,1511] name[1512,1513] ([1513,1514] )[1514,1515] {[1519,1520] }[1520,1521] }[1522,1523] }[1524,1525] {[1526,1527] class[1529,1534] name[1535,1536] {[1537,1538] name[1539,1540] ([1543,1544] name[1544,1545] )[1548,1549] {[1553,1554] return[1555,1561] name[1562,1563] }[1564,1565] }[1566,1567] }[1568,1569] {[1570,1571] class[1573,1578] name[1579,1580] {[1581,1582] name[1583,1584] ([1585,1586] )[1586,1587] {[1588,1589] }[1589,1590] }[1591,1592] }[1593,1594] {[1595,1596] class[1598,1603] name[1604,1605] {[1606,1607] name[1608,1609] ([1610,1611] )[1611,1612] {[1616,1617] }[1617,1618] }[1619,1620] }[1621,1622] {[1623,1624] class[1626,1631] name[1632,1633] {[1634,1635] string[1636,1639|1637,1638]="a" ([1639,1640] )[1640,1641] {[1642,1643] }[1643,1644] num[1645,1646] ([1646,1647] )[1647,1648] {[1649,1650] }[1650,1651] [[1652,1653] name[1653,1654] ][1654,1655] ([1655,1656] )[1656,1657] {[1658,1659] }[1659,1660] privateId[1661,1663|1662,1663]="c" ([1663,1664] )[1664,1665] {[1666,1667] }[1667,1668] }[1669,1670] }[1671,1672] {[1673,1674] class[1676,1681] name[1682,1683] {[1684,1685] name[1686,1691] name[1692,1693] ([1693,1694] )[1694,1695] {[1708,1709] }[1709,1710] *[1711,1712] name[1712,1713] ([1713,1714] )[1714,1715] {[1719,1720] }[1720,1721] name[1722,1727] *[1728,1729] name[1729,1730] ([1733,1734] )[1734,1735] {[1736,1737] }[1737,1738] }[1739,1740] }[1741,1742] {[1743,1744] class[1746,1751] name[1752,1753] {[1754,1755] name[1756,1762] name[1763,1764] ([1764,1765] )[1765,1766] {[1767,1768] }[1768,1769] name[1770,1776] name[1777,1782] name[1783,1784] ([1784,1785] )[1785,1786] {[1787,1788] }[1788,1789] name[1790,1796] *[1797,1798] name[1798,1799] ([1799,1800] )[1800,1801] {[1802,1803] }[1803,1804] name[1805,1811] name[1812,1817] *[1818,1819] name[1819,1820] ([1820,1821] )[1821,1822] {[1823,1824] }[1824,1825] }[1826,1827] }[1828,1829] {[1830,1831] class[1833,1838] name[1839,1840] {[1841,1842] ;[1843,1844] name[1850,1851] ([1851,1852] )[1852,1853] {[1854,1855] }[1855,1856] ;[1857,1858] name[1865,1871] name[1872,1873] ([1873,1874] )[1874,1875] {[1876,1877] }[1877,1878] ;[1879,1880] name[1889,1894] name[1895,1896] ([1896,1897] )[1897,1898] {[1899,1900] }[1900,1901] ;[1902,1903] *[1909,1910] name[1910,1911] ([1911,1912] )[1912,1913] {[1914,1915] }[1915,1916] ;[1917,1918] name[1924,1929] *[1930,1931] name[1931,1932] ([1932,1933] )[1933,1934] {[1935,1936] }[1936,1937] }[1938,1939] }[1940,1941] {[1942,1943] class[1945,1950] name[1951,1952] {[1953,1954] name[1955,1958] name[1959,1960] ([1960,1961] )[1961,1962] {[1966,1967] return[1968,1974] num[1975,1976] }[1977,1978] name[1979,1982] name[1983,1984] ([1984,1985] name[1985,1986] )[1989,1990] {[1991,1992] }[1992,1993] }[1994,1995] }[1996,1997] {[1998,1999] class[2001,2006] name[2007,2008] {[2009,2010] name[2011,2017] name[2018,2021] name[2022,2023] ([2023,2024] )[2024,2025] {[2029,2030] return[2031,2037] num[2038,2039] }[2040,2041] ;[2042,2043] name[2049,2055] name[2056,2059] name[2060,2061] ([2061,2062] name[2062,2063] )[2063,2064] {[2065,2066] }[2066,2067] }[2068,2069] }[2070,2071] {[2072,2073] class[2075,2080] name[2081,2082] {[2083,2084] ;[2085,2086] ;[2093,2094] name[2105,2106] ([2106,2107] name[2107,2108] )[2109,2110] {[2111,2112] }[2112,2113] }[2114,2115] }[2116,2117] {[2118,2119] class[2121,2126] name[2127,2128] {[2129,2130] ;[2131,2132] ;[2146,2147] name[2165,2176] ([2176,2177] name[2177,2178] )[2182,2183] {[2184,2185] }[2185,2186] }[2187,2188] }[2189,2190] {[2191,2192] class[2194,2199] name[2200,2201] {[2202,2203] name[2204,2215] ([2215,2216] name[2216,2224] )[2224,2225] {[2226,2227] }[2227,2228] }[2229,2230] }[2231,2232] {[2233,2234] class[2236,2241] name[2242,2243] {[2244,2245] ;[2246,2247] name[2253,2264] ([2264,2265] )[2265,2266] {[2267,2268] }[2268,2269] }[2270,2271] }[2272,2273] {[2274,2275] class[2277,2282] name[2283,2284] {[2285,2286] ;[2287,2288] ;[2310,2311] name[2318,2329] ([2329,2330] name[2330,2331] )[2332,2333] {[2334,2335] }[2335,2336] }[2337,2338] }[2339,2340] {[2341,2342] class[2344,2349] name[2350,2351] {[2352,2353] string[2354,2367|2355,2366]="constructor" ([2367,2368] )[2368,2369] {[2370,2371] }[2371,2372] }[2373,2374] }[2375,2376] {[2377,2378] class[2380,2385] name[2386,2387] {[2388,2389] ;[2390,2391] }[2405,2406] }[2407,2408] {[2409,2410] class[2412,2417] name[2418,2419] {[2420,2421] ;[2422,2423] }[2444,2445] }[2446,2447] {[2448,2449] class[2451,2456] name[2457,2458] {[2459,2460] ;[2461,2462] ;[2486,2487] }[2517,2518] }[2519,2520] {[2521,2522] class[2524,2529] name[2530,2531] {[2532,2533] ;[2534,2535] [[2550,2551] name[2551,2552] ][2552,2553] ;[2556,2557] [[2558,2559] name[2559,2560] ][2560,2561] ([2561,2562] )[2562,2563] {[2567,2568] }[2568,2569] }[2570,2571] }[2572,2573] {[2574,2575] class[2577,2582] name[2583,2584] {[2585,2586] name[2587,2593] {[2594,2595] }[2595,2596] }[2597,2598] }[2599,2600] {[2601,2602] class[2604,2609] name[2610,2611] {[2612,2613] name[2614,2620] {[2621,2622] name[2623,2626] name[2627,2628] =[2632,2633] name[2634,2635] ;[2640,2641] }[2642,2643] }[2644,2645] }[2646,2647] {[2648,2649] class[2651,2656] name[2657,2658] {[2659,2660] name[2661,2667] ;[2667,2668] name[2669,2675] ;[2675,2676] name[2677,2684] ;[2684,2685] name[2686,2694] ;[2694,2695] name[2696,2703] ;[2703,2704] name[2705,2713] ;[2713,2714] name[2715,2723] }[2724,2725] }[2726,2727] {[2728,2729] class[2731,2736] name[2737,2738] {[2739,2740] name[2741,2747] =[2748,2749] num[2750,2751] ;[2751,2752] name[2753,2759] =[2760,2761] num[2762,2763] ;[2763,2764] name[2765,2773] =[2774,2775] num[2776,2777] ;[2777,2778] name[2779,2786] =[2787,2788] num[2789,2790] ;[2790,2791] name[2792,2800] =[2801,2802] num[2803,2804] ;[2804,2805] name[2806,2814] =[2815,2816] num[2817,2818] }[2819,2820] }[2821,2822] {[2823,2824] class[2826,2831] name[2832,2833] {[2834,2835] name[2836,2842] ;[2845,2846] name[2847,2853] ;[2856,2857] name[2858,2866] ;[2869,2870] name[2871,2878] ;[2881,2882] name[2883,2891] ;[2894,2895] name[2896,2904] }[2908,2909] }[2910,2911] {[2912,2913] class[2915,2920] name[2921,2922] {[2923,2924] name[2925,2931] ([2931,2932] )[2932,2933] {[2934,2935] }[2935,2936] name[2937,2943] ([2943,2944] )[2944,2945] {[2946,2947] }[2947,2948] name[2949,2957] ([2957,2958] )[2958,2959] {[2960,2961] }[2961,2962] name[2963,2970] ([2970,2971] )[2971,2972] {[2973,2974] }[2974,2975] name[2976,2984] ([2984,2985] )[2985,2986] {[2987,2988] }[2988,2989] name[2990,2998] ([2998,2999] )[2999,3000] {[3001,3002] }[3002,3003] }[3004,3005] }[3006,3007] {[3008,3009] class[3011,3016] name[3017,3018] {[3019,3020] name[3021,3027] ([3030,3031] )[3031,3032] {[3033,3034] }[3034,3035] name[3036,3042] ([3045,3046] )[3046,3047] {[3048,3049] }[3049,3050] name[3051,3059] ([3062,3063] )[3063,3064] {[3065,3066] }[3066,3067] name[3068,3071] ([3074,3075] )[3075,3076] {[3077,3078] }[3078,3079] name[3080,3083] ([3086,3087] )[3087,3088] {[3089,3090] }[3090,3091] name[3092,3097] ([3100,3101] )[3101,3102] {[3103,3104] }[3104,3105] }[3106,3107] }[3108,3109] {[3110,3111] class[3113,3118] name[3119,3120] {[3121,3122] name[3123,3129] ;[3133,3134] name[3135,3143] ;[3147,3148] name[3149,3152] ;[3156,3157] name[3158,3161] ;[3165,3166] name[3167,3172] }[3177,3178] }[3179,3180] {[3181,3182] class[3184,3189] name[3190,3191] {[3192,3193] name[3194,3200] ;[3204,3205] name[3206,3214] ;[3218,3219] name[3220,3223] ;[3227,3228] name[3229,3234] }[3239,3240] }[3241,3242] {[3243,3244] class[3246,3251] name[3252,3253] {[3254,3255] name[3256,3262] name[3263,3269] ;[3269,3270] name[3271,3277] name[3278,3286] ;[3286,3287] name[3288,3294] name[3295,3301] ;[3301,3302] ;[3303,3304] name[3310,3316] ;[3316,3317] ;[3318,3319] name[3327,3335] }[3336,3337] }[3338,3339] {[3340,3341] class[3343,3348] name[3349,3350] {[3351,3352] name[3353,3356] ;[3356,3357] name[3358,3361] ;[3361,3362] name[3363,3368] ;[3368,3369] name[3370,3376] name[3377,3380] ;[3380,3381] name[3382,3388] name[3389,3392] ;[3392,3393] name[3394,3400] name[3401,3406] }[3407,3408] }[3409,3410] {[3411,3412] class[3414,3419] name[3420,3421] {[3422,3423] name[3424,3427] name[3429,3430] ([3430,3431] )[3431,3432] {[3433,3434] }[3434,3435] }[3436,3437] }[3438,3439] {[3440,3441] class[3443,3448] name[3449,3450] {[3451,3452] name[3453,3461] name[3463,3464] }[3465,3466] }[3467,3468] {[3469,3470] class[3472,3477] name[3478,3479] {[3480,3481] name[3482,3488] name[3490,3491] }[3492,3493] }[3494,3495] {[3496,3497] class[3499,3504] name[3505,3506] {[3507,3508] name[3509,3515] name[3517,3518] }[3519,3520] }[3521,3522] {[3523,3524] class[3526,3531] name[3532,3533] {[3534,3535] name[3536,3543] name[3545,3546] }[3547,3548] }[3549,3550] {[3551,3552] class[3554,3559] name[3560,3561] {[3562,3563] name[3564,3565] name[3567,3568] }[3569,3570] }[3571,3572] {[3573,3574] class[3576,3581] name[3582,3583] {[3584,3585] name[3586,3587] name[3592,3593] }[3597,3598] }[3599,3600] {[3601,3602] class[3604,3609] name[3610,3611] {[3612,3613] name[3614,3615] ;[3615,3616] [[3620,3621] name[3621,3622] ][3622,3623] }[3624,3625] }[3626,3627] {[3628,3629] class[3631,3636] name[3637,3638] {[3639,3640] name[3641,3642] *[3647,3648] name[3648,3649] ([3649,3650] )[3650,3651] {[3652,3653] }[3653,3654] }[3655,3656] }[3657,3658] {[3659,3660] class[3662,3667] name[3668,3669] {[3670,3671] name[3672,3673] [[3675,3676] string[3676,3679|3677,3678]="b" ][3679,3680] }[3684,3685] }[3686,3687] {[3688,3689] class[3691,3696] name[3697,3698] {[3699,3700] name[3701,3702] ;[3710,3711] ;[3712,3713] ;[3714,3715] name[3716,3717] }[3718,3719] }[3720,3721] {[3722,3723] class[3725,3730] name[3731,3732] {[3733,3734] in[3735,3737] ;[3737,3738] instanceof[3739,3749] ;[3749,3750] name[3751,3755] ;[3755,3756] name[3757,3759] ;[3759,3760] name[3761,3763] ;[3763,3764] name[3765,3767] ;[3767,3768] new[3769,3772] ;[3772,3773] class[3774,3779] ;[3779,3780] if[3781,3783] }[3784,3785] }[3786,3787] {[3788,3789] class[3791,3796] name[3797,3798] {[3799,3800] name[3801,3802] ;[3805,3806] }[3807,3808] class[3809,3814] name[3815,3816] {[3817,3818] }[3818,3819] }[3820,3821] {[3822,3823] class[3825,3830] name[3831,3832] {[3833,3834] name[3835,3836] =[3837,3838] ([3839,3840] name[3840,3841] )[3844,3845] =>[3849,3851] name[3852,3853] ;[3853,3854] name[3855,3856] =[3857,3858] name[3859,3864] ([3868,3869] name[3869,3870] )[3873,3874] =>[3875,3877] name[3878,3879] }[3880,3881] }[3882,3883] {[3884,3885] class[3887,3892] name[3893,3894] {[3895,3896] name[3897,3898] =[3908,3909] ([3910,3911] )[3911,3912] =>[3913,3915] name[3916,3917] }[3918,3919] }[3920,3921] {[3922,3923] class[3925,3930] name[3931,3932] {[3933,3934] name[3935,3936] =[3947,3948] {[3949,3950] }[3950,3951] }[3952,3953] }[3954,3955] {[3956,3957] class[3959,3964] name[3965,3966] {[3967,3968] privateId[3969,3971|3970,3971]="a" ;[3975,3976] ;[3977,3978] privateId[3986,3988|3987,3988]="c" =[3989,3990] num[3991,3992] ;[3992,3993] name[3994,4000] privateId[4001,4003|4002,4003]="d" ;[4003,4004] ;[4005,4006] }[4015,4016] }[4017,4018] {[4019,4020] class[4022,4027] name[4028,4029] {[4030,4031] name[4032,4038] name[4039,4044] ;[4044,4045] name[4046,4052] name[4053,4058] name[4059,4060] ([4060,4061] )[4061,4062] {[4063,4064] }[4064,4065] name[4066,4072] name[4082,4087] }[4088,4089] }[4090,4091] {[4092,4093] class[4095,4100] name[4101,4102] {[4106,4107] name[4108,4109] ;[4112,4113] name[4114,4115] ([4115,4116] name[4116,4117] )[4120,4121] {[4128,4129] return[4130,4136] this[4137,4141] }[4142,4143] name[4144,4145] ([4145,4146] )[4146,4147] {[4159,4160] return[4161,4167] true[4168,4172] }[4173,4174] name[4175,4176] ([4176,4177] )[4177,4178] {[4193,4194] }[4194,4195] }[4196,4197] }[4198,4199] {[4200,4201] class[4203,4208] name[4209,4210] {[4211,4212] name[4213,4214] ([4214,4215] )[4222,4223] {[4224,4225] }[4225,4226] }[4227,4228] }[4229,4230] {[4231,4232] class[4234,4239] name[4240,4241] {[4242,4243] ;[4244,4245] ;[4258,4259] ;[4271,4272] }[4286,4287] }[4288,4289] ;[4290,4291] ;[4403,4404] ;[4437,4438] {[4485,4486] class[4488,4493] name[4494,4495] {[4496,4497] name[4498,4499] ([4499,4500] )[4500,4501] {[4502,4503] super[4504,4509] .[4509,4510] name[4510,4511] ([4514,4515] name[4515,4516] )[4516,4517] ;[4517,4518] super[4519,4524] .[4524,4525] name[4525,4526] ;[4527,4528] }[4529,4530] }[4531,4532] }[4533,4534] {[4535,4536] class[4538,4543] name[4544,4545] {[4546,4547] ;[4548,4549] name[4555,4556] =[4557,4558] num[4559,4560] ;[4560,4561] name[4562,4563] ([4563,4564] )[4564,4565] {[4566,4567] }[4567,4568] ;[4569,4570] }[4571,4572] }[4573,4574] {[4575,4576] class[4578,4583] name[4584,4585] {[4586,4587] name[4588,4596] ;[4596,4597] }[4598,4599] }[4600,4601] {[4602,4603] class[4605,4610] name[4611,4612] {[4613,4614] name[4615,4623] =[4624,4625] num[4626,4627] ;[4627,4628] name[4629,4637] ([4637,4638] )[4638,4639] {[4640,4641] }[4641,4642] }[4643,4644] }[4645,4646] {[4647,4648] class[4650,4655] name[4656,4657] {[4658,4659] name[4660,4668] }[4672,4673] }[4674,4675] end=4676
```

## parses: tree

```
Program[0,4676] sourceType="module"
  body[0]: ClassDeclaration[0,10]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,10]
  body[1]: BlockStatement[11,29]
    body: ClassDeclaration[14,27]
      id: Identifier[20,21] name="A"
      body: ClassBody[25,27]
  body[2]: BlockStatement[30,62]
    body: ClassDeclaration[33,60]
      id: Identifier[39,40] name="A"
      body: ClassBody[58,60]
  body[3]: BlockStatement[63,101]
    body: ClassDeclaration[66,99]
      id: Identifier[72,73] name="A"
      body: ClassBody[97,99]
  body[4]: BlockStatement[102,126]
    body: ClassDeclaration[105,124]
      id: Identifier[111,112] name="A"
      body: ClassBody[122,124]
  body[5]: BlockStatement[127,152]
    body: ClassDeclaration[130,150]
      id: Identifier[136,137] name="A"
      superClass: Identifier[146,147] name="B"
      body: ClassBody[148,150]
  body[6]: BlockStatement[153,181]
    body: ClassDeclaration[156,179]
      id: Identifier[162,163] name="A"
      superClass: Identifier[172,173] name="B"
      body: ClassBody[177,179]
  body[7]: BlockStatement[182,212]
    body: ClassDeclaration[185,210]
      id: Identifier[191,192] name="A"
      superClass: MemberExpression[201,204]
        object: Identifier[201,202] name="B"
        property: Identifier[203,204] name="C"
      body: ClassBody[208,210]
  body[8]: BlockStatement[213,245]
    body: ClassDeclaration[216,243]
      id: Identifier[222,223] name="A"
      superClass: Identifier[233,234] name="B"
      body: ClassBody[241,243]
  body[9]: BlockStatement[246,276]
    body: ClassDeclaration[249,274]
      id: Identifier[255,256] name="A"
      superClass: CallExpression[265,268]
        callee: Identifier[265,266] name="B"
      body: ClassBody[272,274]
  body[10]: BlockStatement[277,307]
    body: ClassDeclaration[280,305]
      id: Identifier[286,287] name="A"
      superClass: CallExpression[296,302]
        callee: Identifier[296,297] name="B"
      body: ClassBody[303,305]
  body[11]: BlockStatement[308,341]
    body: ClassDeclaration[311,339]
      id: Identifier[317,318] name="A"
      superClass: CallExpression[327,333]
        callee: Identifier[327,328] name="B"
      body: ClassBody[337,339]
  body[12]: BlockStatement[342,373]
    body: ClassDeclaration[345,371]
      id: Identifier[351,352] name="A"
      superClass: CallExpression[361,368]
        callee: Identifier[361,362] name="f"
        arguments: Identifier[366,367] name="b"
      body: ClassBody[369,371]
  body[13]: BlockStatement[374,402]
    body: ClassDeclaration[377,400]
      id: Identifier[383,384] name="A"
      body: ClassBody[398,400]
  body[14]: BlockStatement[403,439]
    body: ClassDeclaration[406,437]
      id: Identifier[412,413] name="A"
      body: ClassBody[435,437]
  body[15]: BlockStatement[440,478]
    body: ClassDeclaration[443,476]
      id: Identifier[449,450] name="A"
      superClass: Identifier[459,460] name="B"
      body: ClassBody[474,476]
  body[16]: BlockStatement[479,529]
    body: ClassDeclaration[482,527]
      id: Identifier[488,489] name="A"
      superClass: Identifier[501,502] name="B"
      body: ClassBody[525,527]
  body[17]: VariableDeclaration[530,547] kind="let"
    declarations: VariableDeclarator[534,546]
      id: Identifier[534,535] name="a"
      init: ClassExpression[538,546]
        body: ClassBody[544,546]
  body[18]: BlockStatement[548,573]
    body: VariableDeclaration[551,571] kind="let"
      declarations: VariableDeclarator[555,570]
        id: Identifier[555,556] name="a"
        init: ClassExpression[559,570]
          body: ClassBody[568,570]
  body[19]: BlockStatement[574,609]
    body: VariableDeclaration[577,607] kind="let"
      declarations: VariableDeclarator[581,606]
        id: Identifier[581,582] name="a"
        init: ClassExpression[585,606]
          body: ClassBody[604,606]
  body[20]: BlockStatement[610,650]
    body: VariableDeclaration[613,648] kind="let"
      declarations: VariableDeclarator[617,647]
        id: Identifier[617,618] name="a"
        init: ClassExpression[621,647]
          id: Identifier[627,628] name="B"
          body: ClassBody[645,647]
  body[21]: BlockStatement[651,686]
    body: VariableDeclaration[654,684] kind="let"
      declarations: VariableDeclarator[658,683]
        id: Identifier[658,659] name="a"
        init: ClassExpression[662,683]
          superClass: Identifier[676,677] name="B"
          body: ClassBody[681,683]
  body[22]: BlockStatement[687,711]
    body: ClassDeclaration[699,709]
      id: Identifier[705,706] name="A"
      body: ClassBody[707,709]
  body[23]: BlockStatement[712,749]
    body: ClassDeclaration[724,747]
      id: Identifier[730,731] name="A"
      superClass: Identifier[743,744] name="B"
      body: ClassBody[745,747]
  body[24]: BlockStatement[797,822]
    body[0]: ExpressionStatement[800,808]
      expression: Identifier[800,808] name="abstract"
    body[1]: ClassDeclaration[810,820]
      id: Identifier[816,817] name="A"
      body: ClassBody[818,820]
  body[25]: BlockStatement[823,842]
    body: ClassDeclaration[826,840]
      id: Identifier[832,833] name="A"
      body: ClassBody[834,840]
        body: PropertyDefinition[836,838]
          key: Identifier[836,837] name="a"
  body[26]: BlockStatement[843,864]
    body: ClassDeclaration[846,862]
      id: Identifier[852,853] name="A"
      body: ClassBody[854,862]
        body: PropertyDefinition[856,857]
          key: Identifier[856,857] name="a"
  body[27]: BlockStatement[865,890]
    body: ClassDeclaration[868,888]
      id: Identifier[874,875] name="A"
      body: ClassBody[876,888]
        body: PropertyDefinition[878,886]
          key: Identifier[878,879] name="a"
          value: Identifier[885,886] name="c"
  body[28]: BlockStatement[891,918]
    body: ClassDeclaration[894,916]
      id: Identifier[900,901] name="A"
      body: ClassBody[902,916]
        body: PropertyDefinition[904,909]
          key: Identifier[904,905] name="a"
          value: Identifier[908,909] name="b"
  body[29]: BlockStatement[919,941]
    body: ClassDeclaration[922,939]
      id: Identifier[928,929] name="A"
      body: ClassBody[930,939]
        body: PropertyDefinition[932,933]
          key: Identifier[932,933] name="a"
  body[30]: BlockStatement[942,962]
    body: ClassDeclaration[945,960]
      id: Identifier[951,952] name="A"
      body: ClassBody[953,960]
        body: PropertyDefinition[955,958]
          key: Identifier[955,956] name="a"
  body[31]: BlockStatement[963,985]
    body: ClassDeclaration[966,983]
      id: Identifier[972,973] name="A"
      body: ClassBody[974,983]
        body: PropertyDefinition[976,977]
          key: Identifier[976,977] name="a"
  body[32]: BlockStatement[986,1038]
    body: ClassDeclaration[989,1036]
      id: Identifier[995,996] name="A"
      body: ClassBody[997,1036]
        body[0]: PropertyDefinition[999,1006]
          key: Literal[999,1002] value="a" raw="\"a\""
        body[1]: PropertyDefinition[1007,1012]
          key: Literal[1007,1008] value=1 raw="1"
        body[2]: PropertyDefinition[1013,1020] computed
          key: Identifier[1014,1015] name="d"
        body[3]: PropertyDefinition[1021,1027]
          key: PrivateIdentifier[1021,1023] name="f"
        body[4]: PropertyDefinition[1028,1030]
          key: PrivateIdentifier[1028,1030] name="h"
  body[33]: BlockStatement[1039,1067]
    body: ClassDeclaration[1042,1065]
      id: Identifier[1048,1049] name="A"
      body: ClassBody[1050,1065]
        body: PropertyDefinition[1052,1060] static
          key: Identifier[1059,1060] name="a"
  body[34]: BlockStatement[1068,1098]
    body: ClassDeclaration[1071,1096]
      id: Identifier[1077,1078] name="A"
      body: ClassBody[1079,1096]
        body: PropertyDefinition[1090,1091]
          key: Identifier[1090,1091] name="a"
  body[35]: BlockStatement[1099,1148]
    body: ClassDeclaration[1102,1146]
      id: Identifier[1108,1109] name="A"
      body: ClassBody[1110,1146]
        body[0]: PropertyDefinition[1119,1121]
          key: Identifier[1119,1120] name="a"
        body[1]: PropertyDefinition[1130,1132]
          key: Identifier[1130,1131] name="b"
        body[2]: PropertyDefinition[1143,1144]
          key: Identifier[1143,1144] name="c"
  body[36]: BlockStatement[1149,1217]
    body: ClassDeclaration[1152,1215]
      id: Identifier[1158,1159] name="A"
      body: ClassBody[1160,1215]
        body[0]: PropertyDefinition[1178,1180]
          key: Identifier[1178,1179] name="a"
        body[1]: PropertyDefinition[1189,1213] static
          key: Identifier[1205,1206] name="b"
          value: Identifier[1212,1213] name="d"
  body[37]: BlockStatement[1218,1247]
    body: ClassDeclaration[1221,1245]
      id: Identifier[1227,1228] name="A"
      body: ClassBody[1229,1245]
  body[38]: BlockStatement[1248,1373]
    body: ClassDeclaration[1260,1371]
      id: Identifier[1266,1267] name="A"
      body: ClassBody[1268,1371]
  body[39]: BlockStatement[1374,1474]
    body: ClassDeclaration[1386,1472]
      id: Identifier[1392,1393] name="A"
      body: ClassBody[1394,1472]
  body[40]: BlockStatement[1475,1498]
    body: ClassDeclaration[1478,1496]
      id: Identifier[1484,1485] name="A"
      body: ClassBody[1486,1496]
        body: MethodDefinition[1488,1494] kind="method"
          key: Identifier[1488,1489] name="a"
          value: FunctionExpression[1489,1494]
            body: BlockStatement[1492,1494]
  body[41]: BlockStatement[1499,1525]
    body: ClassDeclaration[1502,1523]
      id: Identifier[1508,1509] name="A"
      body: ClassBody[1510,1523]
        body: MethodDefinition[1512,1521] kind="method"
          key: Identifier[1512,1513] name="a"
          value: FunctionExpression[1513,1521]
            body: BlockStatement[1519,1521]
  body[42]: BlockStatement[1526,1569]
    body: ClassDeclaration[1529,1567]
      id: Identifier[1535,1536] name="A"
      body: ClassBody[1537,1567]
        body: MethodDefinition[1539,1565] kind="method"
          key: Identifier[1539,1540] name="a"
          value: FunctionExpression[1543,1565]
            params: Identifier[1544,1545] name="b"
            body: BlockStatement[1553,1565]
              body: ReturnStatement[1555,1563]
                argument: Identifier[1562,1563] name="b"
  body[43]: BlockStatement[1570,1594]
    body: ClassDeclaration[1573,1592]
      id: Identifier[1579,1580] name="A"
      body: ClassBody[1581,1592]
        body: MethodDefinition[1583,1590] kind="method"
          key: Identifier[1583,1584] name="a"
          value: FunctionExpression[1585,1590]
            body: BlockStatement[1588,1590]
  body[44]: BlockStatement[1595,1622]
    body: ClassDeclaration[1598,1620]
      id: Identifier[1604,1605] name="A"
      body: ClassBody[1606,1620]
        body: MethodDefinition[1608,1618] kind="method"
          key: Identifier[1608,1609] name="a"
          value: FunctionExpression[1610,1618]
            body: BlockStatement[1616,1618]
  body[45]: BlockStatement[1623,1672]
    body: ClassDeclaration[1626,1670]
      id: Identifier[1632,1633] name="A"
      body: ClassBody[1634,1670]
        body[0]: MethodDefinition[1636,1644] kind="method"
          key: Literal[1636,1639] value="a" raw="\"a\""
          value: FunctionExpression[1639,1644]
            body: BlockStatement[1642,1644]
        body[1]: MethodDefinition[1645,1651] kind="method"
          key: Literal[1645,1646] value=1 raw="1"
          value: FunctionExpression[1646,1651]
            body: BlockStatement[1649,1651]
        body[2]: MethodDefinition[1652,1660] computed kind="method"
          key: Identifier[1653,1654] name="b"
          value: FunctionExpression[1655,1660]
            body: BlockStatement[1658,1660]
        body[3]: MethodDefinition[1661,1668] kind="method"
          key: PrivateIdentifier[1661,1663] name="c"
          value: FunctionExpression[1663,1668]
            body: BlockStatement[1666,1668]
  body[46]: BlockStatement[1673,1742]
    body: ClassDeclaration[1676,1740]
      id: Identifier[1682,1683] name="A"
      body: ClassBody[1684,1740]
        body[0]: MethodDefinition[1686,1710] kind="method"
          key: Identifier[1692,1693] name="a"
          value: FunctionExpression[1693,1710] async
            body: BlockStatement[1708,1710]
        body[1]: MethodDefinition[1711,1721] kind="method"
          key: Identifier[1712,1713] name="c"
          value: FunctionExpression[1713,1721] generator
            body: BlockStatement[1719,1721]
        body[2]: MethodDefinition[1722,1738] kind="method"
          key: Identifier[1729,1730] name="e"
          value: FunctionExpression[1733,1738] generator async
            body: BlockStatement[1736,1738]
  body[47]: BlockStatement[1743,1829]
    body: ClassDeclaration[1746,1827]
      id: Identifier[1752,1753] name="A"
      body: ClassBody[1754,1827]
        body[0]: MethodDefinition[1756,1769] static kind="method"
          key: Identifier[1763,1764] name="a"
          value: FunctionExpression[1764,1769]
            body: BlockStatement[1767,1769]
        body[1]: MethodDefinition[1770,1789] static kind="method"
          key: Identifier[1783,1784] name="b"
          value: FunctionExpression[1784,1789] async
            body: BlockStatement[1787,1789]
        body[2]: MethodDefinition[1790,1804] static kind="method"
          key: Identifier[1798,1799] name="c"
          value: FunctionExpression[1799,1804] generator
            body: BlockStatement[1802,1804]
        body[3]: MethodDefinition[1805,1825] static kind="method"
          key: Identifier[1819,1820] name="d"
          value: FunctionExpression[1820,1825] generator async
            body: BlockStatement[1823,1825]
  body[48]: BlockStatement[1830,1941]
    body: ClassDeclaration[1833,1939]
      id: Identifier[1839,1840] name="A"
      body: ClassBody[1841,1939]
        body[0]: MethodDefinition[1850,1856] kind="method"
          key: Identifier[1850,1851] name="a"
          value: FunctionExpression[1851,1856]
            body: BlockStatement[1854,1856]
        body[1]: MethodDefinition[1865,1878] static kind="method"
          key: Identifier[1872,1873] name="b"
          value: FunctionExpression[1873,1878]
            body: BlockStatement[1876,1878]
        body[2]: MethodDefinition[1889,1901] kind="method"
          key: Identifier[1895,1896] name="c"
          value: FunctionExpression[1896,1901] async
            body: BlockStatement[1899,1901]
        body[3]: MethodDefinition[1909,1916] kind="method"
          key: Identifier[1910,1911] name="d"
          value: FunctionExpression[1911,1916] generator
            body: BlockStatement[1914,1916]
        body[4]: MethodDefinition[1924,1937] kind="method"
          key: Identifier[1931,1932] name="e"
          value: FunctionExpression[1932,1937] generator async
            body: BlockStatement[1935,1937]
  body[49]: BlockStatement[1942,1997]
    body: ClassDeclaration[1945,1995]
      id: Identifier[1951,1952] name="A"
      body: ClassBody[1953,1995]
        body[0]: MethodDefinition[1955,1978] kind="get"
          key: Identifier[1959,1960] name="a"
          value: FunctionExpression[1960,1978]
            body: BlockStatement[1966,1978]
              body: ReturnStatement[1968,1976]
                argument: Literal[1975,1976] value=1 raw="1"
        body[1]: MethodDefinition[1979,1993] kind="set"
          key: Identifier[1983,1984] name="a"
          value: FunctionExpression[1984,1993]
            params: Identifier[1985,1986] name="c"
            body: BlockStatement[1991,1993]
  body[50]: BlockStatement[1998,2071]
    body: ClassDeclaration[2001,2069]
      id: Identifier[2007,2008] name="A"
      body: ClassBody[2009,2069]
        body[0]: MethodDefinition[2011,2041] static kind="get"
          key: Identifier[2022,2023] name="a"
          value: FunctionExpression[2023,2041]
            body: BlockStatement[2029,2041]
              body: ReturnStatement[2031,2039]
                argument: Literal[2038,2039] value=1 raw="1"
        body[1]: MethodDefinition[2049,2067] static kind="set"
          key: Identifier[2060,2061] name="a"
          value: FunctionExpression[2061,2067]
            params: Identifier[2062,2063] name="c"
            body: BlockStatement[2065,2067]
  body[51]: BlockStatement[2072,2117]
    body: ClassDeclaration[2075,2115]
      id: Identifier[2081,2082] name="A"
      body: ClassBody[2083,2115]
        body: MethodDefinition[2105,2113] kind="method"
          key: Identifier[2105,2106] name="a"
          value: FunctionExpression[2106,2113]
            params: Identifier[2107,2108] name="f"
            body: BlockStatement[2111,2113]
  body[52]: BlockStatement[2118,2190]
    body: ClassDeclaration[2121,2188]
      id: Identifier[2127,2128] name="A"
      body: ClassBody[2129,2188]
        body: MethodDefinition[2165,2186] kind="constructor"
          key: Identifier[2165,2176] name="constructor"
          value: FunctionExpression[2176,2186]
            params: Identifier[2177,2178] name="a"
            body: BlockStatement[2184,2186]
  body[53]: BlockStatement[2191,2232]
    body: ClassDeclaration[2194,2230]
      id: Identifier[2200,2201] name="A"
      body: ClassBody[2202,2230]
        body: MethodDefinition[2204,2228] kind="constructor"
          key: Identifier[2204,2215] name="constructor"
          value: FunctionExpression[2215,2228]
            params: Identifier[2216,2224] name="readonly"
            body: BlockStatement[2226,2228]
  body[54]: BlockStatement[2233,2273]
    body: ClassDeclaration[2236,2271]
      id: Identifier[2242,2243] name="A"
      body: ClassBody[2244,2271]
        body: MethodDefinition[2253,2269] kind="constructor"
          key: Identifier[2253,2264] name="constructor"
          value: FunctionExpression[2264,2269]
            body: BlockStatement[2267,2269]
  body[55]: BlockStatement[2274,2340]
    body: ClassDeclaration[2277,2338]
      id: Identifier[2283,2284] name="A"
      body: ClassBody[2285,2338]
        body: MethodDefinition[2318,2336] kind="constructor"
          key: Identifier[2318,2329] name="constructor"
          value: FunctionExpression[2329,2336]
            params: Identifier[2330,2331] name="a"
            body: BlockStatement[2334,2336]
  body[56]: BlockStatement[2341,2376]
    body: ClassDeclaration[2344,2374]
      id: Identifier[2350,2351] name="A"
      body: ClassBody[2352,2374]
        body: MethodDefinition[2354,2372] kind="constructor"
          key: Literal[2354,2367] value="constructor" raw="\"constructor\""
          value: FunctionExpression[2367,2372]
            body: BlockStatement[2370,2372]
  body[57]: BlockStatement[2377,2408]
    body: ClassDeclaration[2380,2406]
      id: Identifier[2386,2387] name="A"
      body: ClassBody[2388,2406]
  body[58]: BlockStatement[2409,2447]
    body: ClassDeclaration[2412,2445]
      id: Identifier[2418,2419] name="A"
      body: ClassBody[2420,2445]
  body[59]: BlockStatement[2448,2520]
    body: ClassDeclaration[2451,2518]
      id: Identifier[2457,2458] name="A"
      body: ClassBody[2459,2518]
  body[60]: BlockStatement[2521,2573]
    body: ClassDeclaration[2524,2571]
      id: Identifier[2530,2531] name="A"
      body: ClassBody[2532,2571]
        body[0]: PropertyDefinition[2550,2557] computed
          key: Identifier[2551,2552] name="c"
        body[1]: MethodDefinition[2558,2569] computed kind="method"
          key: Identifier[2559,2560] name="e"
          value: FunctionExpression[2561,2569]
            body: BlockStatement[2567,2569]
  body[61]: BlockStatement[2574,2600]
    body: ClassDeclaration[2577,2598]
      id: Identifier[2583,2584] name="A"
      body: ClassBody[2585,2598]
        body: StaticBlock[2587,2596]
  body[62]: BlockStatement[2601,2647]
    body: ClassDeclaration[2604,2645]
      id: Identifier[2610,2611] name="A"
      body: ClassBody[2612,2645]
        body: StaticBlock[2614,2643]
          body: VariableDeclaration[2623,2641] kind="let"
            declarations: VariableDeclarator[2627,2635]
              id: Identifier[2627,2628] name="a"
              init: Identifier[2634,2635] name="c"
  body[63]: BlockStatement[2648,2727]
    body: ClassDeclaration[2651,2725]
      id: Identifier[2657,2658] name="A"
      body: ClassBody[2659,2725]
        body[0]: PropertyDefinition[2661,2668]
          key: Identifier[2661,2667] name="static"
        body[1]: PropertyDefinition[2669,2676]
          key: Identifier[2669,2675] name="public"
        body[2]: PropertyDefinition[2677,2685]
          key: Identifier[2677,2684] name="private"
        body[3]: PropertyDefinition[2686,2695]
          key: Identifier[2686,2694] name="readonly"
        body[4]: PropertyDefinition[2696,2704]
          key: Identifier[2696,2703] name="declare"
        body[5]: PropertyDefinition[2705,2714]
          key: Identifier[2705,2713] name="abstract"
        body[6]: PropertyDefinition[2715,2723]
          key: Identifier[2715,2723] name="override"
  body[64]: BlockStatement[2728,2822]
    body: ClassDeclaration[2731,2820]
      id: Identifier[2737,2738] name="A"
      body: ClassBody[2739,2820]
        body[0]: PropertyDefinition[2741,2752]
          key: Identifier[2741,2747] name="static"
          value: Literal[2750,2751] value=1 raw="1"
        body[1]: PropertyDefinition[2753,2764]
          key: Identifier[2753,2759] name="public"
          value: Literal[2762,2763] value=2 raw="2"
        body[2]: PropertyDefinition[2765,2778]
          key: Identifier[2765,2773] name="readonly"
          value: Literal[2776,2777] value=3 raw="3"
        body[3]: PropertyDefinition[2779,2791]
          key: Identifier[2779,2786] name="declare"
          value: Literal[2789,2790] value=4 raw="4"
        body[4]: PropertyDefinition[2792,2805]
          key: Identifier[2792,2800] name="abstract"
          value: Literal[2803,2804] value=5 raw="5"
        body[5]: PropertyDefinition[2806,2818]
          key: Identifier[2806,2814] name="override"
          value: Literal[2817,2818] value=6 raw="6"
  body[65]: BlockStatement[2823,2911]
    body: ClassDeclaration[2826,2909]
      id: Identifier[2832,2833] name="A"
      body: ClassBody[2834,2909]
        body[0]: PropertyDefinition[2836,2846]
          key: Identifier[2836,2842] name="static"
        body[1]: PropertyDefinition[2847,2857]
          key: Identifier[2847,2853] name="public"
        body[2]: PropertyDefinition[2858,2870]
          key: Identifier[2858,2866] name="readonly"
        body[3]: PropertyDefinition[2871,2882]
          key: Identifier[2871,2878] name="declare"
        body[4]: PropertyDefinition[2883,2895]
          key: Identifier[2883,2891] name="abstract"
        body[5]: PropertyDefinition[2896,2904]
          key: Identifier[2896,2904] name="override"
  body[66]: BlockStatement[2912,3007]
    body: ClassDeclaration[2915,3005]
      id: Identifier[2921,2922] name="A"
      body: ClassBody[2923,3005]
        body[0]: MethodDefinition[2925,2936] kind="method"
          key: Identifier[2925,2931] name="static"
          value: FunctionExpression[2931,2936]
            body: BlockStatement[2934,2936]
        body[1]: MethodDefinition[2937,2948] kind="method"
          key: Identifier[2937,2943] name="public"
          value: FunctionExpression[2943,2948]
            body: BlockStatement[2946,2948]
        body[2]: MethodDefinition[2949,2962] kind="method"
          key: Identifier[2949,2957] name="readonly"
          value: FunctionExpression[2957,2962]
            body: BlockStatement[2960,2962]
        body[3]: MethodDefinition[2963,2975] kind="method"
          key: Identifier[2963,2970] name="declare"
          value: FunctionExpression[2970,2975]
            body: BlockStatement[2973,2975]
        body[4]: MethodDefinition[2976,2989] kind="method"
          key: Identifier[2976,2984] name="abstract"
          value: FunctionExpression[2984,2989]
            body: BlockStatement[2987,2989]
        body[5]: MethodDefinition[2990,3003] kind="method"
          key: Identifier[2990,2998] name="override"
          value: FunctionExpression[2998,3003]
            body: BlockStatement[3001,3003]
  body[67]: BlockStatement[3008,3109]
    body: ClassDeclaration[3011,3107]
      id: Identifier[3017,3018] name="A"
      body: ClassBody[3019,3107]
        body[0]: MethodDefinition[3021,3035] kind="method"
          key: Identifier[3021,3027] name="static"
          value: FunctionExpression[3030,3035]
            body: BlockStatement[3033,3035]
        body[1]: MethodDefinition[3036,3050] kind="method"
          key: Identifier[3036,3042] name="public"
          value: FunctionExpression[3045,3050]
            body: BlockStatement[3048,3050]
        body[2]: MethodDefinition[3051,3067] kind="method"
          key: Identifier[3051,3059] name="readonly"
          value: FunctionExpression[3062,3067]
            body: BlockStatement[3065,3067]
        body[3]: MethodDefinition[3068,3079] kind="method"
          key: Identifier[3068,3071] name="get"
          value: FunctionExpression[3074,3079]
            body: BlockStatement[3077,3079]
        body[4]: MethodDefinition[3080,3091] kind="method"
          key: Identifier[3080,3083] name="set"
          value: FunctionExpression[3086,3091]
            body: BlockStatement[3089,3091]
        body[5]: MethodDefinition[3092,3105] kind="method"
          key: Identifier[3092,3097] name="async"
          value: FunctionExpression[3100,3105]
            body: BlockStatement[3103,3105]
  body[68]: BlockStatement[3110,3180]
    body: ClassDeclaration[3113,3178]
      id: Identifier[3119,3120] name="A"
      body: ClassBody[3121,3178]
        body[0]: PropertyDefinition[3123,3134]
          key: Identifier[3123,3129] name="static"
        body[1]: PropertyDefinition[3135,3148]
          key: Identifier[3135,3143] name="readonly"
        body[2]: PropertyDefinition[3149,3157]
          key: Identifier[3149,3152] name="get"
        body[3]: PropertyDefinition[3158,3166]
          key: Identifier[3158,3161] name="set"
        body[4]: PropertyDefinition[3167,3172]
          key: Identifier[3167,3172] name="async"
  body[69]: BlockStatement[3181,3242]
    body: ClassDeclaration[3184,3240]
      id: Identifier[3190,3191] name="A"
      body: ClassBody[3192,3240]
        body[0]: PropertyDefinition[3194,3205]
          key: Identifier[3194,3200] name="static"
        body[1]: PropertyDefinition[3206,3219]
          key: Identifier[3206,3214] name="readonly"
        body[2]: PropertyDefinition[3220,3228]
          key: Identifier[3220,3223] name="get"
        body[3]: PropertyDefinition[3229,3234]
          key: Identifier[3229,3234] name="async"
  body[70]: BlockStatement[3243,3339]
    body: ClassDeclaration[3246,3337]
      id: Identifier[3252,3253] name="A"
      body: ClassBody[3254,3337]
        body[0]: PropertyDefinition[3256,3270] static
          key: Identifier[3263,3269] name="static"
        body[1]: PropertyDefinition[3271,3287] static
          key: Identifier[3278,3286] name="readonly"
        body[2]: PropertyDefinition[3288,3302] static
          key: Identifier[3295,3301] name="public"
        body[3]: PropertyDefinition[3310,3317]
          key: Identifier[3310,3316] name="public"
        body[4]: PropertyDefinition[3327,3335]
          key: Identifier[3327,3335] name="readonly"
  body[71]: BlockStatement[3340,3410]
    body: ClassDeclaration[3343,3408]
      id: Identifier[3349,3350] name="A"
      body: ClassBody[3351,3408]
        body[0]: PropertyDefinition[3353,3357]
          key: Identifier[3353,3356] name="get"
        body[1]: PropertyDefinition[3358,3362]
          key: Identifier[3358,3361] name="set"
        body[2]: PropertyDefinition[3363,3369]
          key: Identifier[3363,3368] name="async"
        body[3]: PropertyDefinition[3370,3381] static
          key: Identifier[3377,3380] name="get"
        body[4]: PropertyDefinition[3382,3393] static
          key: Identifier[3389,3392] name="set"
        body[5]: PropertyDefinition[3394,3406] static
          key: Identifier[3401,3406] name="async"
  body[72]: BlockStatement[3411,3439]
    body: ClassDeclaration[3414,3437]
      id: Identifier[3420,3421] name="A"
      body: ClassBody[3422,3437]
        body: MethodDefinition[3424,3435] kind="get"
          key: Identifier[3429,3430] name="a"
          value: FunctionExpression[3430,3435]
            body: BlockStatement[3433,3435]
  body[73]: BlockStatement[3440,3468]
    body: ClassDeclaration[3443,3466]
      id: Identifier[3449,3450] name="A"
      body: ClassBody[3451,3466]
        body[0]: PropertyDefinition[3453,3461]
          key: Identifier[3453,3461] name="readonly"
        body[1]: PropertyDefinition[3463,3464]
          key: Identifier[3463,3464] name="a"
  body[74]: BlockStatement[3469,3495]
    body: ClassDeclaration[3472,3493]
      id: Identifier[3478,3479] name="A"
      body: ClassBody[3480,3493]
        body[0]: PropertyDefinition[3482,3488]
          key: Identifier[3482,3488] name="public"
        body[1]: PropertyDefinition[3490,3491]
          key: Identifier[3490,3491] name="a"
  body[75]: BlockStatement[3496,3522]
    body: ClassDeclaration[3499,3520]
      id: Identifier[3505,3506] name="A"
      body: ClassBody[3507,3520]
        body: PropertyDefinition[3509,3518] static
          key: Identifier[3517,3518] name="a"
  body[76]: BlockStatement[3523,3550]
    body: ClassDeclaration[3526,3548]
      id: Identifier[3532,3533] name="A"
      body: ClassBody[3534,3548]
        body[0]: PropertyDefinition[3536,3543]
          key: Identifier[3536,3543] name="declare"
        body[1]: PropertyDefinition[3545,3546]
          key: Identifier[3545,3546] name="a"
  body[77]: BlockStatement[3551,3572]
    body: ClassDeclaration[3554,3570]
      id: Identifier[3560,3561] name="A"
      body: ClassBody[3562,3570]
        body[0]: PropertyDefinition[3564,3565]
          key: Identifier[3564,3565] name="a"
        body[1]: PropertyDefinition[3567,3568]
          key: Identifier[3567,3568] name="b"
  body[78]: BlockStatement[3573,3600]
    body: ClassDeclaration[3576,3598]
      id: Identifier[3582,3583] name="A"
      body: ClassBody[3584,3598]
        body[0]: PropertyDefinition[3586,3587]
          key: Identifier[3586,3587] name="a"
        body[1]: PropertyDefinition[3592,3593]
          key: Identifier[3592,3593] name="c"
  body[79]: BlockStatement[3601,3627]
    body: ClassDeclaration[3604,3625]
      id: Identifier[3610,3611] name="A"
      body: ClassBody[3612,3625]
        body[0]: PropertyDefinition[3614,3615]
          key: Identifier[3614,3615] name="a"
        body[1]: PropertyDefinition[3620,3623] computed
          key: Identifier[3621,3622] name="c"
  body[80]: BlockStatement[3628,3658]
    body: ClassDeclaration[3631,3656]
      id: Identifier[3637,3638] name="A"
      body: ClassBody[3639,3656]
        body[0]: PropertyDefinition[3641,3642]
          key: Identifier[3641,3642] name="a"
        body[1]: MethodDefinition[3647,3654] kind="method"
          key: Identifier[3648,3649] name="c"
          value: FunctionExpression[3649,3654] generator
            body: BlockStatement[3652,3654]
  body[81]: BlockStatement[3659,3687]
    body: ClassDeclaration[3662,3685]
      id: Identifier[3668,3669] name="A"
      body: ClassBody[3670,3685]
        body[0]: PropertyDefinition[3672,3673]
          key: Identifier[3672,3673] name="a"
        body[1]: PropertyDefinition[3675,3680] computed
          key: Literal[3676,3679] value="b" raw="\"b\""
  body[82]: BlockStatement[3688,3721]
    body: ClassDeclaration[3691,3719]
      id: Identifier[3697,3698] name="A"
      body: ClassBody[3699,3719]
        body[0]: PropertyDefinition[3701,3711]
          key: Identifier[3701,3702] name="a"
        body[1]: PropertyDefinition[3716,3717]
          key: Identifier[3716,3717] name="b"
  body[83]: BlockStatement[3722,3787]
    body: ClassDeclaration[3725,3785]
      id: Identifier[3731,3732] name="A"
      body: ClassBody[3733,3785]
        body[0]: PropertyDefinition[3735,3738]
          key: Identifier[3735,3737] name="in"
        body[1]: PropertyDefinition[3739,3750]
          key: Identifier[3739,3749] name="instanceof"
        body[2]: PropertyDefinition[3751,3756]
          key: Identifier[3751,3755] name="type"
        body[3]: PropertyDefinition[3757,3760]
          key: Identifier[3757,3759] name="of"
        body[4]: PropertyDefinition[3761,3764]
          key: Identifier[3761,3763] name="as"
        body[5]: PropertyDefinition[3765,3768]
          key: Identifier[3765,3767] name="is"
        body[6]: PropertyDefinition[3769,3773]
          key: Identifier[3769,3772] name="new"
        body[7]: PropertyDefinition[3774,3780]
          key: Identifier[3774,3779] name="class"
        body[8]: PropertyDefinition[3781,3783]
          key: Identifier[3781,3783] name="if"
  body[84]: BlockStatement[3788,3821]
    body[0]: ClassDeclaration[3791,3808]
      id: Identifier[3797,3798] name="A"
      body: ClassBody[3799,3808]
        body: PropertyDefinition[3801,3806]
          key: Identifier[3801,3802] name="a"
    body[1]: ClassDeclaration[3809,3819]
      id: Identifier[3815,3816] name="C"
      body: ClassBody[3817,3819]
  body[85]: BlockStatement[3822,3883]
    body: ClassDeclaration[3825,3881]
      id: Identifier[3831,3832] name="A"
      body: ClassBody[3833,3881]
        body[0]: PropertyDefinition[3835,3854]
          key: Identifier[3835,3836] name="a"
          value: ArrowFunctionExpression[3839,3853] expression
            params: Identifier[3840,3841] name="b"
            body: Identifier[3852,3853] name="e"
        body[1]: PropertyDefinition[3855,3879]
          key: Identifier[3855,3856] name="f"
          value: ArrowFunctionExpression[3859,3879] expression async
            params: Identifier[3869,3870] name="g"
            body: Identifier[3878,3879] name="g"
  body[86]: BlockStatement[3884,3921]
    body: ClassDeclaration[3887,3919]
      id: Identifier[3893,3894] name="A"
      body: ClassBody[3895,3919]
        body: PropertyDefinition[3897,3917]
          key: Identifier[3897,3898] name="a"
          value: ArrowFunctionExpression[3910,3917] expression
            body: Identifier[3916,3917] name="c"
  body[87]: BlockStatement[3922,3955]
    body: ClassDeclaration[3925,3953]
      id: Identifier[3931,3932] name="A"
      body: ClassBody[3933,3953]
        body: PropertyDefinition[3935,3951]
          key: Identifier[3935,3936] name="a"
          value: ObjectExpression[3949,3951]
  body[88]: BlockStatement[3956,4018]
    body: ClassDeclaration[3959,4016]
      id: Identifier[3965,3966] name="A"
      body: ClassBody[3967,4016]
        body[0]: PropertyDefinition[3969,3976]
          key: PrivateIdentifier[3969,3971] name="a"
        body[1]: PropertyDefinition[3986,3993]
          key: PrivateIdentifier[3986,3988] name="c"
          value: Literal[3991,3992] value=1 raw="1"
        body[2]: PropertyDefinition[3994,4004] static
          key: PrivateIdentifier[4001,4003] name="d"
  body[89]: BlockStatement[4019,4091]
    body: ClassDeclaration[4022,4089]
      id: Identifier[4028,4029] name="A"
      body: ClassBody[4030,4089]
        body[0]: PropertyDefinition[4032,4045] static
          key: Identifier[4039,4044] name="async"
        body[1]: MethodDefinition[4046,4065] static kind="method"
          key: Identifier[4059,4060] name="a"
          value: FunctionExpression[4060,4065] async
            body: BlockStatement[4063,4065]
        body[2]: PropertyDefinition[4066,4087] static
          key: Identifier[4082,4087] name="async"
  body[90]: BlockStatement[4092,4199]
    body: ClassDeclaration[4095,4197]
      id: Identifier[4101,4102] name="A"
      body: ClassBody[4106,4197]
        body[0]: PropertyDefinition[4108,4113]
          key: Identifier[4108,4109] name="a"
        body[1]: MethodDefinition[4114,4143] kind="method"
          key: Identifier[4114,4115] name="b"
          value: FunctionExpression[4115,4143]
            params: Identifier[4116,4117] name="c"
            body: BlockStatement[4128,4143]
              body: ReturnStatement[4130,4141]
                argument: ThisExpression[4137,4141]
        body[2]: MethodDefinition[4144,4174] kind="method"
          key: Identifier[4144,4145] name="d"
          value: FunctionExpression[4145,4174]
            body: BlockStatement[4159,4174]
              body: ReturnStatement[4161,4172]
                argument: Literal[4168,4172] value=true raw="true"
        body[3]: MethodDefinition[4175,4195] kind="method"
          key: Identifier[4175,4176] name="f"
          value: FunctionExpression[4176,4195]
            body: BlockStatement[4193,4195]
  body[91]: BlockStatement[4200,4230]
    body: ClassDeclaration[4203,4228]
      id: Identifier[4209,4210] name="A"
      body: ClassBody[4211,4228]
        body: MethodDefinition[4213,4226] kind="method"
          key: Identifier[4213,4214] name="m"
          value: FunctionExpression[4214,4226]
            body: BlockStatement[4224,4226]
  body[92]: BlockStatement[4231,4289]
    body: ClassDeclaration[4234,4287]
      id: Identifier[4240,4241] name="A"
      body: ClassBody[4242,4287]
  body[93]: BlockStatement[4485,4534]
    body: ClassDeclaration[4488,4532]
      id: Identifier[4494,4495] name="A"
      body: ClassBody[4496,4532]
        body: MethodDefinition[4498,4530] kind="method"
          key: Identifier[4498,4499] name="a"
          value: FunctionExpression[4499,4530]
            body: BlockStatement[4502,4530]
              body[0]: ExpressionStatement[4504,4518]
                expression: CallExpression[4504,4517]
                  callee: MemberExpression[4504,4511]
                    object: Super[4504,4509]
                    property: Identifier[4510,4511] name="b"
                  arguments: Identifier[4515,4516] name="d"
              body[1]: ExpressionStatement[4519,4528]
                expression: MemberExpression[4519,4526]
                  object: Super[4519,4524]
                  property: Identifier[4525,4526] name="e"
  body[94]: BlockStatement[4535,4574]
    body: ClassDeclaration[4538,4572]
      id: Identifier[4544,4545] name="A"
      body: ClassBody[4546,4572]
        body[0]: PropertyDefinition[4555,4561]
          key: Identifier[4555,4556] name="a"
          value: Literal[4559,4560] value=1 raw="1"
        body[1]: MethodDefinition[4562,4568] kind="method"
          key: Identifier[4562,4563] name="b"
          value: FunctionExpression[4563,4568]
            body: BlockStatement[4566,4568]
  body[95]: BlockStatement[4575,4601]
    body: ClassDeclaration[4578,4599]
      id: Identifier[4584,4585] name="A"
      body: ClassBody[4586,4599]
        body: PropertyDefinition[4588,4597]
          key: Identifier[4588,4596] name="accessor"
  body[96]: BlockStatement[4602,4646]
    body: ClassDeclaration[4605,4644]
      id: Identifier[4611,4612] name="A"
      body: ClassBody[4613,4644]
        body[0]: PropertyDefinition[4615,4628]
          key: Identifier[4615,4623] name="accessor"
          value: Literal[4626,4627] value=1 raw="1"
        body[1]: MethodDefinition[4629,4642] kind="method"
          key: Identifier[4629,4637] name="accessor"
          value: FunctionExpression[4637,4642]
            body: BlockStatement[4640,4642]
  body[97]: BlockStatement[4647,4675]
    body: ClassDeclaration[4650,4673]
      id: Identifier[4656,4657] name="A"
      body: ClassBody[4658,4673]
        body: PropertyDefinition[4660,4668]
          key: Identifier[4660,4668] name="accessor"
```

## prints {"mode":"beautify"}: code

```
class A {}
{
  class A {}
}
{
  class A {}
}
{
  class A {}
}
{
  class A {}
}
{
  class A extends B {}
}
{
  class A extends B {}
}
{
  class A extends B.C {}
}
{
  class A extends B {}
}
{
  class A extends(B()){}
}
{
  class A extends(B()){}
}
{
  class A extends(B()){}
}
{
  class A extends(f(b)){}
}
{
  class A {}
}
{
  class A {}
}
{
  class A extends B {}
}
{
  class A extends B {}
}
let a = class {};
{
  let a = class {};
}
{
  let a = class {};
}
{
  let a = class B {};
}
{
  let a = class extends B {};
}
{
  class A {}
}
{
  class A extends B {}
}
{
  abstract;
  class A {}
}
{
  class A {
    a;
  }
}
{
  class A {
    a;
  }
}
{
  class A {
    a=c;
  }
}
{
  class A {
    a=b;
  }
}
{
  class A {
    a;
  }
}
{
  class A {
    a;
  }
}
{
  class A {
    a;
  }
}
{
  class A {
    a;
    1;
    [d];
    #f;
    #h;
  }
}
{
  class A {
    static a;
  }
}
{
  class A {
    a;
  }
}
{
  class A {
    a;
    b;
    c;
  }
}
{
  class A {
    a;
    static b=d;
  }
}
{
  class A {}
}
{
  class A {}
}
{
  class A {}
}
{
  class A {
    a() {}
  }
}
{
  class A {
    a() {}
  }
}
{
  class A {
    a(b) {
      return b;
    }
  }
}
{
  class A {
    a() {}
  }
}
{
  class A {
    a() {}
  }
}
{
  class A {
    a() {}
    1() {}
    [b]() {}
    #c() {}
  }
}
{
  class A {
    async a() {}
    * c() {}
    async* e() {}
  }
}
{
  class A {
    static a() {}
    static async b() {}
    static * c() {}
    static async* d() {}
  }
}
{
  class A {
    a() {}
    static b() {}
    async c() {}
    * d() {}
    async* e() {}
  }
}
{
  class A {
    get a() {
      return 1;
    }
    set a(c) {}
  }
}
{
  class A {
    static get a() {
      return 1;
    }
    static set a(c) {}
  }
}
{
  class A {
    a(f) {}
  }
}
{
  class A {
    constructor(a) {}
  }
}
{
  class A {
    constructor(readonly) {}
  }
}
{
  class A {
    constructor() {}
  }
}
{
  class A {
    constructor(a) {}
  }
}
{
  class A {
    constructor() {}
  }
}
{
  class A {}
}
{
  class A {}
}
{
  class A {}
}
{
  class A {
    [c];
    [e]() {}
  }
}
{
  class A {
    static {}
  }
}
{
  class A {
    static {
      let a = c;
    }
  }
}
{
  class A {
    static;
    public;
    private;
    readonly;
    declare;
    abstract;
    override;
  }
}
{
  class A {
    static=1;
    public=2;
    readonly=3;
    declare=4;
    abstract=5;
    override=6;
  }
}
{
  class A {
    static;
    public;
    readonly;
    declare;
    abstract;
    override;
  }
}
{
  class A {
    static() {}
    public() {}
    readonly() {}
    declare() {}
    abstract() {}
    override() {}
  }
}
{
  class A {
    static() {}
    public() {}
    readonly() {}
    get() {}
    set() {}
    async() {}
  }
}
{
  class A {
    static;
    readonly;
    get;
    set;
    async;
  }
}
{
  class A {
    static;
    readonly;
    get;
    async;
  }
}
{
  class A {
    static static;
    static readonly;
    static public;
    public;
    readonly;
  }
}
{
  class A {
    get;
    set;
    async;
    static get;
    static set;
    static async;
  }
}
{
  class A {
    get a() {}
  }
}
{
  class A {
    readonly;
    a;
  }
}
{
  class A {
    public;
    a;
  }
}
{
  class A {
    static a;
  }
}
{
  class A {
    declare;
    a;
  }
}
{
  class A {
    a;
    b;
  }
}
{
  class A {
    a;
    c;
  }
}
{
  class A {
    a;
    [c];
  }
}
{
  class A {
    a;
    * c() {}
  }
}
{
  class A {
    a;
    ["b"];
  }
}
{
  class A {
    a;
    b;
  }
}
{
  class A {
    in;
    instanceof;
    type;
    of;
    as;
    is;
    new;
    class;
    if;
  }
}
{
  class A {
    a;
  }
  class C {}
}
{
  class A {
    a=(b) => e;
    f=async (g) => g;
  }
}
{
  class A {
    a=() => c;
  }
}
{
  class A {
    a={};
  }
}
{
  class A {
    #a;
    #c=1;
    static #d;
  }
}
{
  class A {
    static async;
    static async a() {}
    static async;
  }
}
{
  class A {
    a;
    b(c) {
      return this;
    }
    d() {
      return true;
    }
    f() {}
  }
}
{
  class A {
    m() {}
  }
}
{
  class A {}
}
{
  class A {
    a() {
      super.b(d);
      super.e;
    }
  }
}
{
  class A {
    a=1;
    b() {}
  }
}
{
  class A {
    accessor;
  }
}
{
  class A {
    accessor=1;
    accessor() {}
  }
}
{
  class A {
    accessor;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{}{class A{}}{class A{}}{class A{}}{class A{}}{class A extends B{}}{class A extends B{}}{class A extends B.C{}}{class A extends B{}}{class A extends(B()){}}{class A extends(B()){}}{class A extends(B()){}}{class A extends(f(b)){}}{class A{}}{class A{}}{class A extends B{}}{class A extends B{}}let a=class{};{let a=class{}}{let a=class{}}{let a=class B{}}{let a=class extends B{}}{class A{}}{class A extends B{}}{abstract;class A{}}{class A{a}}{class A{a}}{class A{a=c}}{class A{a=b}}{class A{a}}{class A{a}}{class A{a}}{class A{a;1;[d];#f;#h}}{class A{static a}}{class A{a}}{class A{a;b;c}}{class A{a;static b=d}}{class A{}}{class A{}}{class A{}}{class A{a(){}}}{class A{a(){}}}{class A{a(b){return b}}}{class A{a(){}}}{class A{a(){}}}{class A{a(){}1(){}[b](){}#c(){}}}{class A{async a(){}*c(){}async*e(){}}}{class A{static a(){}static async b(){}static*c(){}static async*d(){}}}{class A{a(){}static b(){}async c(){}*d(){}async*e(){}}}{class A{get a(){return 1}set a(c){}}}{class A{static get a(){return 1}static set a(c){}}}{class A{a(f){}}}{class A{constructor(a){}}}{class A{constructor(readonly){}}}{class A{constructor(){}}}{class A{constructor(a){}}}{class A{constructor(){}}}{class A{}}{class A{}}{class A{}}{class A{[c];[e](){}}}{class A{static{}}}{class A{static{let a=c}}}{class A{static;public;private;readonly;declare;abstract;override}}{class A{static=1;public=2;readonly=3;declare=4;abstract=5;override=6}}{class A{static;public;readonly;declare;abstract;override}}{class A{static(){}public(){}readonly(){}declare(){}abstract(){}override(){}}}{class A{static(){}public(){}readonly(){}get(){}set(){}async(){}}}{class A{static;readonly;get;set;async}}{class A{static;readonly;get;async}}{class A{static static;static readonly;static public;public;readonly}}{class A{get;set;async;static get;static set;static async}}{class A{get a(){}}}{class A{readonly;a}}{class A{public;a}}{class A{static a}}{class A{declare;a}}{class A{a;b}}{class A{a;c}}{class A{a;[c]}}{class A{a;*c(){}}}{class A{a;["b"]}}{class A{a;b}}{class A{in;instanceof;type;of;as;is;new;class;if}}{class A{a}class C{}}{class A{a=b=>e;f=async g=>g}}{class A{a=()=>c}}{class A{a={}}}{class A{#a;#c=1;static#d}}{class A{static async;static async a(){}static async}}{class A{a;b(c){return this}d(){return true}f(){}}}{class A{m(){}}}{class A{}}{class A{a(){super.b(d);super.e}}}{class A{a=1;b(){}}}{class A{accessor}}{class A{accessor=1;accessor(){}}}{class A{accessor}}
```

## prints {"mode":"copy"}: code

```
class A {}
{
	class A    {}
}
{
	class A                  {}
}
{
	class A                        {}
}
{
	class A          {}
}
{
	class A extends B {}
}
{
	class A extends B    {}
}
{
	class A extends B.C    {}
}
{
	class A extends (B     ) {}
}
{
	class A extends B()    {}
}
{
	class A extends B   () {}
}
{
	class A extends B   ()    {}
}
{
	class A extends f   (b) {}
}
{
	class A              {}
}
{
	class A                      {}
}
{
	class A extends B              {}
}
{
	class A    extends B                       {}
}
let a = class {};
{
	let a = class    {};
}
{
	let a = class              {};
}
{
	let a = class B                 {};
}
{
	let a = class extends B    {};
}
{
	         class A {}
}
{
	         class A    extends B {}
}
;                 
;                          
{
	abstract
	class A {}
}
{
	class A { a; }
}
{
	class A { a    }
}
{
	class A { a    = c }
}
{
	class A { a = b      }
}
{
	class A { a     }
}
{
	class A { a ; }
}
{
	class A { a     }
}
{
	class A { "a"   ; 1   ; [d]   ; #f   ; #h     }
}
{
	class A { static a    }
}
{
	class A { ;        a    }
}
{
	class A { ;      a; ;       b; ;         c }
}
{
	class A { ;               a; ;       static          b    = d }
}
{
	class A { ;            }
}
{
	         class A { ;           ;              ;                    ;                  ;                                }
}
{
	         class A { ;                ;                 ;                    ;                  }
}
{
	class A { a() {} }
}
{
	class A { a()    {} }
}
{
	class A { a   (b   )    { return b } }
}
{
	class A { a () {} }
}
{
	class A { a ()    {} }
}
{
	class A { "a"() {} 1() {} [b]() {} #c() {} }
}
{
	class A { async a()             {} *c()    {} async *e   () {} }
}
{
	class A { static a() {} static async b() {} static *c() {} static async *d() {} }
}
{
	class A { ;      a() {} ;       static b() {} ;         async c() {} ;      *d() {} ;      async *e() {} }
}
{
	class A { get a()    { return 1 } set a(c   ) {} }
}
{
	class A { static get a()    { return 1 } ;      static set a(c) {} }
}
{
	class A { ;       ;           a(f ) {} }
}
{
	class A { ;              ;                  constructor(a    ) {} }
}
{
	class A { constructor(readonly) {} }
}
{
	class A { ;      constructor() {} }
}
{
	class A { ;                      ;       constructor(a ) {} }
}
{
	class A { "constructor"() {} }
}
{
	class A { ;              }
}
{
	class A { ;                     }
}
{
	class A { ;                        ;                              }
}
{
	class A { ;               [c]   ; [e]()    {} }
}
{
	class A { static {} }
}
{
	class A { static { let a    = c     ; } }
}
{
	class A { static; public; private; readonly; declare; abstract; override }
}
{
	class A { static = 1; public = 2; readonly = 3; declare = 4; abstract = 5; override = 6 }
}
{
	class A { static   ; public   ; readonly   ; declare   ; abstract   ; override    }
}
{
	class A { static() {} public() {} readonly() {} declare() {} abstract() {} override() {} }
}
{
	class A { static   () {} public   () {} readonly   () {} get   () {} set   () {} async   () {} }
}
{
	class A { static    ; readonly    ; get    ; set    ; async     }
}
{
	class A { static    ; readonly    ; get    ; async     }
}
{
	class A { static static; static readonly; static public; ;      public; ;        readonly }
}
{
	class A { get; set; async; static get; static set; static async }
}
{
	class A { get
	a() {} }
}
{
	class A { readonly
	a }
}
{
	class A { public
	a }
}
{
	class A { static
	a }
}
{
	class A { declare
	a }
}
{
	class A { a
	b }
}
{
	class A { a   
	c    }
}
{
	class A { a;  
	[c] }
}
{
	class A { a   
	*c() {} }
}
{
	class A { a
	["b"]    }
}
{
	class A { a        ; ; ; b }
}
{
	class A { in; instanceof; type; of; as; is; new; class; if }
}
{
	class A { a   ; } class C {}
}
{
	class A { a = (b   )    => e; f = async    (g   ) => g }
}
{
	class A { a          = () => c }
}
{
	class A { a           = {} }
}
{
	class A { #a    ; ;        #c = 1; static #d; ;         }
}
{
	class A { static async; static async a() {} static          async }
}
{
	class A    { a   ; b(c   )       { return this } d()            { return true } f()               {} }
}
{
	class A { m(       ) {} }
}
{
	class A { ;             ;            ;              }
}
;                                                                                                               
;                       
        
;                                              
{
	class A { a() { super.b   (d); super.e ; } }
}
{
	class A { ;      a = 1; b() {} ; }
}
{
	class A { accessor; }
}
{
	class A { accessor = 1; accessor() {} }
}
{
	class A { accessor    }
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A {}
{
  class A<T> {}
}
{
  class A<T extends U = V> {}
}
{
  class A<in T, out U, in out V> {}
}
{
  class A<const T> {}
}
{
  class A extends B {}
}
{
  class A extends B<c> {}
}
{
  class A extends B.C<d> {}
}
{
  class A extends (B as c) {}
}
{
  class A extends B()<c> {}
}
{
  class A extends B<c>() {}
}
{
  class A extends B<c>()<d> {}
}
{
  class A extends f<a>(b) {}
}
{
  class A implements B {}
}
{
  class A implements B, C.D<e> {}
}
{
  class A extends B implements C {}
}
{
  class A<T> extends B<T> implements C<T>, D {}
}
let a = class {};
{
  let a = class<T> {};
}
{
  let a = class implements B {};
}
{
  let a = class B<T> implements C {};
}
{
  let a = class extends B<c> {};
}
{
  abstract class A {}
}
{
  abstract class A<T> extends B {}
}
declare class A {}
declare abstract class A {}
{
  abstract;
  class A {}
}
{
  class A {
    a;
  }
}
{
  class A {
    a: b;
  }
}
{
  class A {
    a: b = c;
  }
}
{
  class A {
    a = b as c;
  }
}
{
  class A {
    a?: b;
  }
}
{
  class A {
    a?;
  }
}
{
  class A {
    a!: b;
  }
}
{
  class A {
    a: b;
    1: c;
    [d]: e;
    #f: g;
    #h?: i;
  }
}
{
  class A {
    static a: b;
  }
}
{
  class A {
    readonly a: b;
  }
}
{
  class A {
    public a;
    private b;
    protected c;
  }
}
{
  class A {
    public readonly a;
    private static readonly b: c = d;
  }
}
{
  class A {
    declare a: b;
  }
}
{
  abstract class A {
    abstract a;
    abstract b: c;
    abstract readonly d;
    public abstract e;
    protected abstract readonly f: g;
  }
}
{
  abstract class A {
    abstract a(): b;
    abstract c?(): d;
    abstract get e(): f;
    abstract set e(g);
  }
}
{
  class A {
    a() {}
  }
}
{
  class A {
    a(): b {}
  }
}
{
  class A {
    a<T>(b: T): T {
      return b;
    }
  }
}
{
  class A {
    a?() {}
  }
}
{
  class A {
    a?(): b {}
  }
}
{
  class A {
    a() {}
    1() {}
    [b]() {}
    #c() {}
  }
}
{
  class A {
    async a(): Promise<b> {}
    * c(): d {}
    async* e<T>() {}
  }
}
{
  class A {
    static a() {}
    static async b() {}
    static * c() {}
    static async* d() {}
  }
}
{
  class A {
    public a() {}
    private static b() {}
    protected async c() {}
    public * d() {}
    public async* e() {}
  }
}
{
  class A {
    get a(): b {
      return 1;
    }
    set a(c: d) {}
  }
}
{
  class A {
    static get a(): b {
      return 1;
    }
    public static set a(c) {}
  }
}
{
  class A {
    a(): b;
    a(c: d): e;
    a(f?) {}
  }
}
{
  class A {
    constructor();
    constructor(a: b);
    constructor(a?: b) {}
  }
}
{
  class A {
    constructor(readonly) {}
  }
}
{
  class A {
    public constructor() {}
  }
}
{
  class A {
    private constructor();
    private constructor(a?) {}
  }
}
{
  class A {
    constructor() {}
  }
}
{
  class A {
    [a: string]: b;
  }
}
{
  class A {
    static [a: string]: b;
  }
}
{
  class A {
    readonly [a: string]: b;
    static readonly [c: number]: d;
  }
}
{
  class A {
    [a: string]: b;
    [c]: d;
    [e](): f {}
  }
}
{
  class A {
    static {}
  }
}
{
  class A {
    static {
      let a: b = c as d;
    }
  }
}
{
  class A {
    static;
    public;
    private;
    readonly;
    declare;
    abstract;
    override;
  }
}
{
  class A {
    static = 1;
    public = 2;
    readonly = 3;
    declare = 4;
    abstract = 5;
    override = 6;
  }
}
{
  class A {
    static: a;
    public: b;
    readonly: c;
    declare: d;
    abstract: e;
    override: f;
  }
}
{
  class A {
    static() {}
    public() {}
    readonly() {}
    declare() {}
    abstract() {}
    override() {}
  }
}
{
  class A {
    static<T>() {}
    public<T>() {}
    readonly<T>() {}
    get<T>() {}
    set<T>() {}
    async<T>() {}
  }
}
{
  class A {
    static?: a;
    readonly?: b;
    get?: c;
    set?: d;
    async?: e;
  }
}
{
  class A {
    static!: a;
    readonly!: b;
    get!: c;
    async!: d;
  }
}
{
  class A {
    static static;
    static readonly;
    static public;
    public public;
    readonly readonly;
  }
}
{
  class A {
    get;
    set;
    async;
    static get;
    static set;
    static async;
  }
}
{
  class A {
    get a() {}
  }
}
{
  class A {
    readonly;
    a;
  }
}
{
  class A {
    public;
    a;
  }
}
{
  class A {
    static a;
  }
}
{
  class A {
    declare;
    a;
  }
}
{
  class A {
    a;
    b;
  }
}
{
  class A {
    a: b;
    c: d;
  }
}
{
  class A {
    a: b;
    [c];
  }
}
{
  class A {
    a: b;
    * c() {}
  }
}
{
  class A {
    a;
    ["b"]: c;
  }
}
{
  class A {
    a: string;
    b;
  }
}
{
  class A {
    in;
    instanceof;
    type;
    of;
    as;
    is;
    new;
    class;
    if;
  }
}
{
  class A {
    a: b;
  }
  class C {}
}
{
  class A {
    a = (b: c): d => e;
    f = async <T>(g: T) => g;
  }
}
{
  class A {
    a: () => b = () => c;
  }
}
{
  class A {
    a: { b: c } = {};
  }
}
{
  class A {
    #a!: b;
    readonly #c = 1;
    static #d;
    declare e;
  }
}
{
  class A {
    static async;
    static async a() {}
    static readonly async;
  }
}
{
  class A<T> {
    a: T;
    b(c: T): this {
      return this;
    }
    d(): this is e {
      return true;
    }
    f(): asserts this {}
  }
}
{
  class A {
    m(this: A) {}
  }
}
{
  class A {
    declare a: b;
    declare c;
    declare [d]: e;
  }
}
declare class A {
  a(): b;
  c;
  constructor(d: e);
  static f(): g;
  get h(): i;
  set h(j);
  private k;
  [l: string]: m;
}
declare class A {
  a(): b;
  c(): d;
}
declare class A<T> extends B<T> implements C {}
{
  class A {
    a() {
      super.b<c>(d);
      super.e!;
    }
  }
}
{
  class A {
    public a = 1;
    b() {}
  }
}
{
  class A {
    accessor;
  }
}
{
  class A {
    accessor = 1;
    accessor() {}
  }
}
{
  class A {
    accessor: a;
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A{}{class A<T>{}}{class A<T extends U=V>{}}{class A<in T,out U,in out V>{}}{class A<const T>{}}{class A extends B{}}{class A extends B<c>{}}{class A extends B.C<d>{}}{class A extends(B as c){}}{class A extends B()<c>{}}{class A extends B<c>(){}}{class A extends B<c>()<d>{}}{class A extends f<a>(b){}}{class A implements B{}}{class A implements B,C.D<e>{}}{class A extends B implements C{}}{class A<T>extends B<T>implements C<T>,D{}}let a=class{};{let a=class<T>{}}{let a=class implements B{}}{let a=class B<T>implements C{}}{let a=class extends B<c>{}}{abstract class A{}}{abstract class A<T>extends B{}}declare class A{}declare abstract class A{}{abstract;class A{}}{class A{a}}{class A{a:b}}{class A{a:b=c}}{class A{a=b as c}}{class A{a?:b}}{class A{a?}}{class A{a!:b}}{class A{a:b;1:c;[d]:e;#f:g;#h?:i}}{class A{static a:b}}{class A{readonly a:b}}{class A{public a;private b;protected c}}{class A{public readonly a;private static readonly b:c=d}}{class A{declare a:b}}{abstract class A{abstract a;abstract b:c;abstract readonly d;public abstract e;protected abstract readonly f:g}}{abstract class A{abstract a():b;abstract c?():d;abstract get e():f;abstract set e(g)}}{class A{a(){}}}{class A{a():b{}}}{class A{a<T>(b:T):T{return b}}}{class A{a?(){}}}{class A{a?():b{}}}{class A{a(){}1(){}[b](){}#c(){}}}{class A{async a():Promise<b>{}*c():d{}async*e<T>(){}}}{class A{static a(){}static async b(){}static*c(){}static async*d(){}}}{class A{public a(){}private static b(){}protected async c(){}public*d(){}public async*e(){}}}{class A{get a():b{return 1}set a(c:d){}}}{class A{static get a():b{return 1}public static set a(c){}}}{class A{a():b;a(c:d):e;a(f?){}}}{class A{constructor();constructor(a:b);constructor(a?:b){}}}{class A{constructor(readonly){}}}{class A{public constructor(){}}}{class A{private constructor();private constructor(a?){}}}{class A{constructor(){}}}{class A{[a:string]:b}}{class A{static[a:string]:b}}{class A{readonly[a:string]:b;static readonly[c:number]:d}}{class A{[a:string]:b;[c]:d;[e]():f{}}}{class A{static{}}}{class A{static{let a:b=c as d}}}{class A{static;public;private;readonly;declare;abstract;override}}{class A{static=1;public=2;readonly=3;declare=4;abstract=5;override=6}}{class A{static:a;public:b;readonly:c;declare:d;abstract:e;override:f}}{class A{static(){}public(){}readonly(){}declare(){}abstract(){}override(){}}}{class A{static<T>(){}public<T>(){}readonly<T>(){}get<T>(){}set<T>(){}async<T>(){}}}{class A{static?:a;readonly?:b;get?:c;set?:d;async?:e}}{class A{static!:a;readonly!:b;get!:c;async!:d}}{class A{static static;static readonly;static public;public public;readonly readonly}}{class A{get;set;async;static get;static set;static async}}{class A{get a(){}}}{class A{readonly;a}}{class A{public;a}}{class A{static a}}{class A{declare;a}}{class A{a;b}}{class A{a:b;c:d}}{class A{a:b;[c]}}{class A{a:b;*c(){}}}{class A{a;["b"]:c}}{class A{a:string;b}}{class A{in;instanceof;type;of;as;is;new;class;if}}{class A{a:b}class C{}}{class A{a=(b:c):d=>e;f=async<T>(g:T)=>g}}{class A{a:()=>b=()=>c}}{class A{a:{b:c}={}}}{class A{#a!:b;readonly#c=1;static#d;declare e}}{class A{static async;static async a(){}static readonly async}}{class A<T>{a:T;b(c:T):this{return this}d():this is e{return true}f():asserts this{}}}{class A{m(this:A){}}}{class A{declare a:b;declare c;declare[d]:e}}declare class A{a():b;c;constructor(d:e);static f():g;get h():i;set h(j);private k;[l:string]:m}declare class A{a():b;c():d}declare class A<T>extends B<T>implements C{}{class A{a(){super.b<c>(d);super.e!}}}{class A{public a=1;b(){}}}{class A{accessor}}{class A{accessor=1;accessor(){}}}{class A{accessor:a}}
```

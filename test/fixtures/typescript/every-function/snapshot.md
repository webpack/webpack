## blanks: code

```
function f(a        )       {}
{
	function f(a         ) {}
}
{
	function f(a         = "b") {}
}
{
	function f(a = 1, b    , ...d     ) {}
}
{
	function f(       ) {}
}
{
	function f(         b   ) {}
}
{
	function f(    ) {}
}
{
	function f({ a, b }   ) {}
}
{
	function f({ a, b }    = {}) {}
}
{
	function f([a, b]    = []) {}
}
{
	function f([a, b]    ) {}
}
;                           
{
	function f(...[a, b]   ) {}
}
{
	function f   () {}
}
{
	function f      () {}
}
{
	function f    () {}
}
{
	function f             () {}
}
{
	function f       () {}
}
{
	function f                 () {}
}
{
	function f         () {}
}
{
	function f                              () {}
}
{
	function f()                 {}
}
{
	function f()            {}
}
{
	function f()         {}
}
{
	function f()            {}
}
{
	function f()               {}
}
{
	function f()          {}
}
{
	function f()     {}
}
{
	function f()           {}
}
{
	function f()     {}
}
{
	function f()          {}
}
{
	function f()         {}
}
{
	function f()           {}
}
{
	function f()                {}
}
{
	async function f()             {}
}
{
	async function f   (a   )             { await a; }
}
{
	function* f()               { yield 1; }
}
{
	async function* f   ()                    {}
}
;                           
{
	;                          
	;                    
	;                    
	function f(a) {}
}
{
	;                            function f(a     ) {}
}
;                     
{
	const f = function (a   )    {};
}
{
	const f = function    (a   )    { return a; };
}
{
	const f = function g   (       ) {};
}
{
	const f = async function*    ()    {};
}
{
	const f = (a   ) => c;
}
{
	const f = (a   )    => d;
}
{
	const f = (a    ) => c;
}
{
	const f = (a ) => c;
}
{
	const f = (a = 1, b    ) => d;
}
{
	const f = (...a     ) => c;
}
{
	const f = ({ a }   ) => c;
}
{
	const f = ({ a }    = {}) => c;
}
{
	const f = ([a]   ) => c;
}
{
	const f =    (a   ) => a;
}
{
	const f =     (a   ) => a;
}
{
	const f =              (a   )    => a;
}
{
	const f =          (a   ) => a;
}
{
	const f =           (a   )    => a;
}
{
	const f = async (a   ) => c;
}
{
	const f = async (a   )             => d;
}
{
	const f = async    (a   ) => a;
}
{
	const f = async     (a   )             => a;
}
{
	const f = async a => a;
}
{
	const f = (a)         => c;
}
{
	const f = (a)            => c;
}
{
	const f = (a)                 => {};
}
{
	const f = ()       => {};
}
{
	const f = ()           => ({ a: 1 });
}
{
	const f = ()         => c;
}
{
	const f = ()      => c;
}
{
	const f = () => ()    => b;
}
{
	const f = (a         ) => c;
}
{
	const f = (a   , c = (d   ) => f) => g;
}
{
	const f = (a   ,) => c;
}
{
	const f = (a          , d     ) => f;
}
a ? (b) : c => d;
a ? (b)    => d : e;
a ? (b, c) : d;
a ? (b) => c : d;
a ? (b)    => d : (e)    => g;
a ? async (b)             => d : e;
a ? (b) : (c)     => e;
a ? { b: (c) } : d;
a ? (b = (c   ) => e) : f;
a ? (b, c)    => e : f;
a ? ((b)    => d) : e;
a ? b ? (c) : (d) : (e);
a ? b ? (c) : (d)    => f : g;
a ?    (b   )    => d : e;
a ? x => (y)    => w : v;
a ? (b)(c) : d;
(a   ) => c;
((a   ) => c)(d);
f((a   ) => c, (d)    => f);
f(a, (b    ) => d);
new Foo((a   )    => d);
[(a   ) => c, (d)    => f];
({ a: (b   ) => d, e: (f)    => h });
({ a(b   )    {}, async e   (f   )             {}, *g()    {}, get i()    { return 1 }, set i(k   ) {} });
({ a   () {}, [b]   () {}, "c"   () {}, 1   () {} });
({ get: 1, set: 2, async: 3, type: 4, get   () {}, set   () {}, async   () {} });
({ async *a   ()    {} });
async (a);
async(a, b);
async   (a);
async < b;
async       (c);
async < b > c;
{
	const f = async function (a   ) {};
}
for (const a = (b)    => d;;) {}
(async (a   )             => d)();
(   (a   ) => a)(1);
{
	function f(a    = c     ) {}
}
{
	function f(a                = undefined, { c = 1, d: { e } }   ) {}
}
{
	function f(readonly, declare, abstract, type) {}
}

```

## writes TypeScript's nodes: tree

```
Program[0,3945] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params: Identifier[11,20] name="a"
      typeAnnotation: TSTypeAnnotation[12,20]
        typeAnnotation: TSStringKeyword[14,20]
    returnType: TSTypeAnnotation[21,27]
      typeAnnotation: TSVoidKeyword[23,27]
    body: BlockStatement[28,30]
  body[1]: BlockStatement[31,61]
    body: FunctionDeclaration[34,59]
      id: Identifier[43,44] name="f"
      params: Identifier[45,55] name="a" optional
        typeAnnotation: TSTypeAnnotation[47,55]
          typeAnnotation: TSStringKeyword[49,55]
      body: BlockStatement[57,59]
  body[2]: BlockStatement[62,97]
    body: FunctionDeclaration[65,95]
      id: Identifier[74,75] name="f"
      params: AssignmentPattern[76,91]
        left: Identifier[76,85] name="a"
          typeAnnotation: TSTypeAnnotation[77,85]
            typeAnnotation: TSStringKeyword[79,85]
        right: Literal[88,91] value="b" raw="\"b\""
      body: BlockStatement[93,95]
  body[3]: BlockStatement[98,141]
    body: FunctionDeclaration[101,139]
      id: Identifier[110,111] name="f"
      params[0]: AssignmentPattern[112,117]
        left: Identifier[112,113] name="a"
        right: Literal[116,117] value=1 raw="1"
      params[1]: Identifier[119,124] name="b" optional
        typeAnnotation: TSTypeAnnotation[121,124]
          typeAnnotation: TSTypeReference[123,124]
            typeName: Identifier[123,124] name="c"
      params[2]: RestElement[126,135]
        argument: Identifier[129,130] name="d"
        typeAnnotation: TSTypeAnnotation[130,135]
          typeAnnotation: TSArrayType[132,135]
            elementType: TSTypeReference[132,133]
              typeName: Identifier[132,133] name="e"
      body: BlockStatement[137,139]
  body[4]: BlockStatement[142,169]
    body: FunctionDeclaration[145,167]
      id: Identifier[154,155] name="f"
      params: Identifier[156,163] name="this"
        typeAnnotation: TSTypeAnnotation[160,163]
          typeAnnotation: TSTypeReference[162,163]
            typeName: Identifier[162,163] name="A"
      body: BlockStatement[165,167]
  body[5]: BlockStatement[170,203]
    body: FunctionDeclaration[173,201]
      id: Identifier[182,183] name="f"
      params[0]: Identifier[184,191] name="this"
        typeAnnotation: TSTypeAnnotation[188,191]
          typeAnnotation: TSTypeReference[190,191]
            typeName: Identifier[190,191] name="A"
      params[1]: Identifier[193,197] name="b"
        typeAnnotation: TSTypeAnnotation[194,197]
          typeAnnotation: TSTypeReference[196,197]
            typeName: Identifier[196,197] name="c"
      body: BlockStatement[199,201]
  body[6]: BlockStatement[204,228]
    body: FunctionDeclaration[207,226]
      id: Identifier[216,217] name="f"
      params: Identifier[218,222] name="this"
      body: BlockStatement[224,226]
  body[7]: BlockStatement[229,260]
    body: FunctionDeclaration[232,258]
      id: Identifier[241,242] name="f"
      params: ObjectPattern[243,254]
        properties[0]: Property[245,246] shorthand kind="init"
          key: Identifier[245,246] name="a"
          value: Identifier[245,246] name="a"
        properties[1]: Property[248,249] shorthand kind="init"
          key: Identifier[248,249] name="b"
          value: Identifier[248,249] name="b"
        typeAnnotation: TSTypeAnnotation[251,254]
          typeAnnotation: TSTypeReference[253,254]
            typeName: Identifier[253,254] name="C"
      body: BlockStatement[256,258]
  body[8]: BlockStatement[261,297]
    body: FunctionDeclaration[264,295]
      id: Identifier[273,274] name="f"
      params: AssignmentPattern[275,291]
        left: ObjectPattern[275,286]
          properties[0]: Property[277,278] shorthand kind="init"
            key: Identifier[277,278] name="a"
            value: Identifier[277,278] name="a"
          properties[1]: Property[280,281] shorthand kind="init"
            key: Identifier[280,281] name="b"
            value: Identifier[280,281] name="b"
          typeAnnotation: TSTypeAnnotation[283,286]
            typeAnnotation: TSTypeReference[285,286]
              typeName: Identifier[285,286] name="C"
        right: ObjectExpression[289,291]
      body: BlockStatement[293,295]
  body[9]: BlockStatement[298,332]
    body: FunctionDeclaration[301,330]
      id: Identifier[310,311] name="f"
      params: AssignmentPattern[312,326]
        left: ArrayPattern[312,321]
          elements[0]: Identifier[313,314] name="a"
          elements[1]: Identifier[316,317] name="b"
          typeAnnotation: TSTypeAnnotation[318,321]
            typeAnnotation: TSTypeReference[320,321]
              typeName: Identifier[320,321] name="C"
        right: ArrayExpression[324,326]
      body: BlockStatement[328,330]
  body[10]: BlockStatement[333,363]
    body: FunctionDeclaration[336,361]
      id: Identifier[345,346] name="f"
      params: ArrayPattern[347,357] optional
        elements[0]: Identifier[348,349] name="a"
        elements[1]: Identifier[351,352] name="b"
        typeAnnotation: TSTypeAnnotation[354,357]
          typeAnnotation: TSTypeReference[356,357]
            typeName: Identifier[356,357] name="C"
      body: BlockStatement[359,361]
  body[11]: TSDeclareFunction[364,392]
    id: Identifier[373,374] name="f"
    params: ObjectPattern[375,384] optional
      properties: Property[377,378] shorthand kind="init"
        key: Identifier[377,378] name="a"
        value: Identifier[377,378] name="a"
      typeAnnotation: TSTypeAnnotation[381,384]
        typeAnnotation: TSTypeReference[383,384]
          typeName: Identifier[383,384] name="C"
    returnType: TSTypeAnnotation[385,391]
      typeAnnotation: TSVoidKeyword[387,391]
  body[12]: BlockStatement[393,425]
    body: FunctionDeclaration[396,423]
      id: Identifier[405,406] name="f"
      params: RestElement[407,419]
        argument: ArrayPattern[410,416]
          elements[0]: Identifier[411,412] name="a"
          elements[1]: Identifier[414,415] name="b"
        typeAnnotation: TSTypeAnnotation[416,419]
          typeAnnotation: TSTypeReference[418,419]
            typeName: Identifier[418,419] name="C"
      body: BlockStatement[421,423]
  body[13]: BlockStatement[426,449]
    body: FunctionDeclaration[429,447]
      id: Identifier[438,439] name="f"
      typeParameters: TSTypeParameterDeclaration[439,442]
        params: TSTypeParameter[440,441]
          name: Identifier[440,441] name="T"
      body: BlockStatement[445,447]
  body[14]: BlockStatement[450,476]
    body: FunctionDeclaration[453,474]
      id: Identifier[462,463] name="f"
      typeParameters: TSTypeParameterDeclaration[463,469]
        params[0]: TSTypeParameter[464,465]
          name: Identifier[464,465] name="T"
        params[1]: TSTypeParameter[467,468]
          name: Identifier[467,468] name="U"
      body: BlockStatement[472,474]
  body[15]: BlockStatement[477,501]
    body: FunctionDeclaration[480,499]
      id: Identifier[489,490] name="f"
      typeParameters: TSTypeParameterDeclaration[490,494]
        params: TSTypeParameter[491,492]
          name: Identifier[491,492] name="T"
      body: BlockStatement[497,499]
  body[16]: BlockStatement[502,535]
    body: FunctionDeclaration[505,533]
      id: Identifier[514,515] name="f"
      typeParameters: TSTypeParameterDeclaration[515,528]
        params: TSTypeParameter[516,527]
          name: Identifier[516,517] name="T"
          constraint: TSTypeReference[526,527]
            typeName: Identifier[526,527] name="U"
      body: BlockStatement[531,533]
  body[17]: BlockStatement[536,563]
    body: FunctionDeclaration[539,561]
      id: Identifier[548,549] name="f"
      typeParameters: TSTypeParameterDeclaration[549,556]
        params: TSTypeParameter[550,555]
          name: Identifier[550,551] name="T"
          default: TSTypeReference[554,555]
            typeName: Identifier[554,555] name="U"
      body: BlockStatement[559,561]
  body[18]: BlockStatement[564,601]
    body: FunctionDeclaration[567,599]
      id: Identifier[576,577] name="f"
      typeParameters: TSTypeParameterDeclaration[577,594]
        params: TSTypeParameter[578,593]
          name: Identifier[578,579] name="T"
          constraint: TSTypeReference[588,589]
            typeName: Identifier[588,589] name="U"
          default: TSTypeReference[592,593]
            typeName: Identifier[592,593] name="V"
      body: BlockStatement[597,599]
  body[19]: BlockStatement[602,631]
    body: FunctionDeclaration[605,629]
      id: Identifier[614,615] name="f"
      typeParameters: TSTypeParameterDeclaration[615,624]
        params: TSTypeParameter[616,623] const
          name: Identifier[622,623] name="T"
      body: BlockStatement[627,629]
  body[20]: BlockStatement[632,682]
    body: FunctionDeclaration[635,680]
      id: Identifier[644,645] name="f"
      typeParameters: TSTypeParameterDeclaration[645,675]
        params: TSTypeParameter[646,674] const
          name: Identifier[652,653] name="T"
          constraint: TSTypeOperator[662,674] operator="readonly"
            typeAnnotation: TSArrayType[671,674]
              elementType: TSTypeReference[671,672]
                typeName: Identifier[671,672] name="a"
      body: BlockStatement[678,680]
  body[21]: BlockStatement[683,719]
    body: FunctionDeclaration[686,717]
      id: Identifier[695,696] name="f"
      returnType: TSTypeAnnotation[698,714]
        typeAnnotation: TSTypePredicate[700,714] asserts
          parameterName: Identifier[708,709] name="a"
          typeAnnotation: TSTypeAnnotation[713,714]
            typeAnnotation: TSTypeReference[713,714]
              typeName: Identifier[713,714] name="b"
      body: BlockStatement[715,717]
  body[22]: BlockStatement[720,751]
    body: FunctionDeclaration[723,749]
      id: Identifier[732,733] name="f"
      returnType: TSTypeAnnotation[735,746]
        typeAnnotation: TSTypePredicate[737,746] asserts
          parameterName: Identifier[745,746] name="a"
      body: BlockStatement[747,749]
  body[23]: BlockStatement[752,780]
    body: FunctionDeclaration[755,778]
      id: Identifier[764,765] name="f"
      returnType: TSTypeAnnotation[767,775]
        typeAnnotation: TSTypePredicate[769,775]
          parameterName: Identifier[769,770] name="a"
          typeAnnotation: TSTypeAnnotation[774,775]
            typeAnnotation: TSTypeReference[774,775]
              typeName: Identifier[774,775] name="b"
      body: BlockStatement[776,778]
  body[24]: BlockStatement[781,812]
    body: FunctionDeclaration[784,810]
      id: Identifier[793,794] name="f"
      returnType: TSTypeAnnotation[796,807]
        typeAnnotation: TSTypePredicate[798,807]
          parameterName: TSThisType[798,802]
          typeAnnotation: TSTypeAnnotation[806,807]
            typeAnnotation: TSTypeReference[806,807]
              typeName: Identifier[806,807] name="b"
      body: BlockStatement[808,810]
  body[25]: BlockStatement[813,847]
    body: FunctionDeclaration[816,845]
      id: Identifier[825,826] name="f"
      returnType: TSTypeAnnotation[828,842]
        typeAnnotation: TSTypePredicate[830,842] asserts
          parameterName: TSThisType[838,842]
      body: BlockStatement[843,845]
  body[26]: BlockStatement[848,877]
    body: FunctionDeclaration[851,875]
      id: Identifier[860,861] name="f"
      returnType: TSTypeAnnotation[863,872]
        typeAnnotation: TSTypeReference[865,872]
          typeName: Identifier[865,872] name="asserts"
      body: BlockStatement[873,875]
  body[27]: BlockStatement[878,902]
    body: FunctionDeclaration[881,900]
      id: Identifier[890,891] name="f"
      returnType: TSTypeAnnotation[893,897]
        typeAnnotation: TSTypeReference[895,897]
          typeName: Identifier[895,897] name="is"
      body: BlockStatement[898,900]
  body[28]: BlockStatement[903,933]
    body: FunctionDeclaration[906,931]
      id: Identifier[915,916] name="f"
      returnType: TSTypeAnnotation[918,928]
        typeAnnotation: TSTypeLiteral[920,928]
          members: TSPropertySignature[922,926]
            key: Identifier[922,923] name="a"
            typeAnnotation: TSTypeAnnotation[923,926]
              typeAnnotation: TSTypeReference[925,926]
                typeName: Identifier[925,926] name="b"
      body: BlockStatement[929,931]
  body[29]: BlockStatement[934,958]
    body: FunctionDeclaration[937,956]
      id: Identifier[946,947] name="f"
      returnType: TSTypeAnnotation[949,953]
        typeAnnotation: TSTypeLiteral[951,953]
      body: BlockStatement[954,956]
  body[30]: BlockStatement[959,988]
    body: FunctionDeclaration[962,986]
      id: Identifier[971,972] name="f"
      returnType: TSTypeAnnotation[974,983]
        typeAnnotation: TSFunctionType[976,983]
          returnType: TSTypeAnnotation[979,983]
            typeAnnotation: TSTypeReference[982,983]
              typeName: Identifier[982,983] name="a"
      body: BlockStatement[984,986]
  body[31]: BlockStatement[989,1017]
    body: FunctionDeclaration[992,1015]
      id: Identifier[1001,1002] name="f"
      returnType: TSTypeAnnotation[1004,1012]
        typeAnnotation: TSTypeReference[1006,1012]
          typeName: TSQualifiedName[1006,1009]
            left: Identifier[1006,1007] name="a"
            right: Identifier[1008,1009] name="b"
          typeArguments: TSTypeParameterInstantiation[1009,1012]
            params: TSTypeReference[1010,1011]
              typeName: Identifier[1010,1011] name="c"
      body: BlockStatement[1013,1015]
  body[32]: BlockStatement[1018,1048]
    body: FunctionDeclaration[1021,1046]
      id: Identifier[1030,1031] name="f"
      returnType: TSTypeAnnotation[1033,1043]
        typeAnnotation: TSTypeQuery[1035,1043]
          exprName: Identifier[1042,1043] name="a"
      body: BlockStatement[1044,1046]
  body[33]: BlockStatement[1049,1084]
    body: FunctionDeclaration[1052,1082]
      id: Identifier[1061,1062] name="f"
      returnType: TSTypeAnnotation[1064,1079]
        typeAnnotation: TSTypeOperator[1066,1079] operator="unique"
          typeAnnotation: TSSymbolKeyword[1073,1079]
      body: BlockStatement[1080,1082]
  body[34]: BlockStatement[1085,1123]
    body: FunctionDeclaration[1088,1121] async
      id: Identifier[1103,1104] name="f"
      returnType: TSTypeAnnotation[1106,1118]
        typeAnnotation: TSTypeReference[1108,1118]
          typeName: Identifier[1108,1115] name="Promise"
          typeArguments: TSTypeParameterInstantiation[1115,1118]
            params: TSTypeReference[1116,1117]
              typeName: Identifier[1116,1117] name="a"
      body: BlockStatement[1119,1121]
  body[35]: BlockStatement[1124,1179]
    body: FunctionDeclaration[1127,1177] async
      id: Identifier[1142,1143] name="f"
      typeParameters: TSTypeParameterDeclaration[1143,1146]
        params: TSTypeParameter[1144,1145]
          name: Identifier[1144,1145] name="T"
      params: Identifier[1147,1151] name="a"
        typeAnnotation: TSTypeAnnotation[1148,1151]
          typeAnnotation: TSTypeReference[1150,1151]
            typeName: Identifier[1150,1151] name="T"
      returnType: TSTypeAnnotation[1152,1164]
        typeAnnotation: TSTypeReference[1154,1164]
          typeName: Identifier[1154,1161] name="Promise"
          typeArguments: TSTypeParameterInstantiation[1161,1164]
            params: TSTypeReference[1162,1163]
              typeName: Identifier[1162,1163] name="T"
      body: BlockStatement[1165,1177]
        body: ExpressionStatement[1167,1175]
          expression: AwaitExpression[1167,1174]
            argument: Identifier[1173,1174] name="a"
  body[36]: BlockStatement[1180,1225]
    body: FunctionDeclaration[1183,1223] generator
      id: Identifier[1193,1194] name="f"
      returnType: TSTypeAnnotation[1196,1210]
        typeAnnotation: TSTypeReference[1198,1210]
          typeName: Identifier[1198,1207] name="Generator"
          typeArguments: TSTypeParameterInstantiation[1207,1210]
            params: TSTypeReference[1208,1209]
              typeName: Identifier[1208,1209] name="a"
      body: BlockStatement[1211,1223]
        body: ExpressionStatement[1213,1221]
          expression: YieldExpression[1213,1220]
            argument: Literal[1219,1220] value=1 raw="1"
  body[37]: BlockStatement[1226,1275]
    body: FunctionDeclaration[1229,1273] generator async
      id: Identifier[1245,1246] name="f"
      typeParameters: TSTypeParameterDeclaration[1246,1249]
        params: TSTypeParameter[1247,1248]
          name: Identifier[1247,1248] name="T"
      returnType: TSTypeAnnotation[1251,1270]
        typeAnnotation: TSTypeReference[1253,1270]
          typeName: Identifier[1253,1267] name="AsyncGenerator"
          typeArguments: TSTypeParameterInstantiation[1267,1270]
            params: TSTypeReference[1268,1269]
              typeName: Identifier[1268,1269] name="T"
      body: BlockStatement[1271,1273]
  body[38]: TSDeclareFunction[1276,1304]
    id: Identifier[1285,1286] name="f"
    params: Identifier[1287,1296] name="a"
      typeAnnotation: TSTypeAnnotation[1288,1296]
        typeAnnotation: TSStringKeyword[1290,1296]
    returnType: TSTypeAnnotation[1297,1303]
      typeAnnotation: TSVoidKeyword[1299,1303]
  body[39]: BlockStatement[1305,1401]
    body[0]: TSDeclareFunction[1308,1335]
      id: Identifier[1317,1318] name="f"
      params: Identifier[1319,1328] name="a"
        typeAnnotation: TSTypeAnnotation[1320,1328]
          typeAnnotation: TSStringKeyword[1322,1328]
      returnType: TSTypeAnnotation[1329,1335]
        typeAnnotation: TSVoidKeyword[1331,1335]
    body[1]: TSDeclareFunction[1337,1358]
      id: Identifier[1346,1347] name="f"
      params: Identifier[1348,1357] name="a"
        typeAnnotation: TSTypeAnnotation[1349,1357]
          typeAnnotation: TSStringKeyword[1351,1357]
    body[2]: TSDeclareFunction[1360,1381]
      id: Identifier[1369,1370] name="f"
      params: Identifier[1371,1380] name="a"
        typeAnnotation: TSTypeAnnotation[1372,1380]
          typeAnnotation: TSNumberKeyword[1374,1380]
    body[3]: FunctionDeclaration[1383,1399]
      id: Identifier[1392,1393] name="f"
      params: Identifier[1394,1395] name="a"
      body: BlockStatement[1397,1399]
  body[40]: BlockStatement[1402,1457]
    body[0]: TSDeclareFunction[1405,1433]
      id: Identifier[1414,1415] name="f"
      params: Identifier[1416,1425] name="a"
        typeAnnotation: TSTypeAnnotation[1417,1425]
          typeAnnotation: TSStringKeyword[1419,1425]
      returnType: TSTypeAnnotation[1426,1432]
        typeAnnotation: TSVoidKeyword[1428,1432]
    body[1]: FunctionDeclaration[1434,1455]
      id: Identifier[1443,1444] name="f"
      params: Identifier[1445,1451] name="a"
        typeAnnotation: TSTypeAnnotation[1446,1451]
          typeAnnotation: TSAnyKeyword[1448,1451]
      body: BlockStatement[1453,1455]
  body[41]: TSDeclareFunction[1458,1480] async
    id: Identifier[1473,1474] name="f"
    returnType: TSTypeAnnotation[1476,1479]
      typeAnnotation: TSTypeReference[1478,1479]
        typeName: Identifier[1478,1479] name="a"
  body[42]: BlockStatement[1481,1518]
    body: VariableDeclaration[1484,1516] kind="const"
      declarations: VariableDeclarator[1490,1515]
        id: Identifier[1490,1491] name="f"
        init: FunctionExpression[1494,1515]
          params: Identifier[1504,1508] name="a"
            typeAnnotation: TSTypeAnnotation[1505,1508]
              typeAnnotation: TSTypeReference[1507,1508]
                typeName: Identifier[1507,1508] name="b"
          returnType: TSTypeAnnotation[1509,1512]
            typeAnnotation: TSTypeReference[1511,1512]
              typeName: Identifier[1511,1512] name="c"
          body: BlockStatement[1513,1515]
  body[43]: BlockStatement[1519,1570]
    body: VariableDeclaration[1522,1568] kind="const"
      declarations: VariableDeclarator[1528,1567]
        id: Identifier[1528,1529] name="f"
        init: FunctionExpression[1532,1567]
          typeParameters: TSTypeParameterDeclaration[1541,1544]
            params: TSTypeParameter[1542,1543]
              name: Identifier[1542,1543] name="T"
          params: Identifier[1545,1549] name="a"
            typeAnnotation: TSTypeAnnotation[1546,1549]
              typeAnnotation: TSTypeReference[1548,1549]
                typeName: Identifier[1548,1549] name="T"
          returnType: TSTypeAnnotation[1550,1553]
            typeAnnotation: TSTypeReference[1552,1553]
              typeName: Identifier[1552,1553] name="T"
          body: BlockStatement[1554,1567]
            body: ReturnStatement[1556,1565]
              argument: Identifier[1563,1564] name="a"
  body[44]: BlockStatement[1571,1612]
    body: VariableDeclaration[1574,1610] kind="const"
      declarations: VariableDeclarator[1580,1609]
        id: Identifier[1580,1581] name="f"
        init: FunctionExpression[1584,1609]
          id: Identifier[1593,1594] name="g"
          typeParameters: TSTypeParameterDeclaration[1594,1597]
            params: TSTypeParameter[1595,1596]
              name: Identifier[1595,1596] name="T"
          params: Identifier[1598,1605] name="this"
            typeAnnotation: TSTypeAnnotation[1602,1605]
              typeAnnotation: TSTypeReference[1604,1605]
                typeName: Identifier[1604,1605] name="A"
          body: BlockStatement[1607,1609]
  body[45]: BlockStatement[1613,1656]
    body: VariableDeclaration[1616,1654] kind="const"
      declarations: VariableDeclarator[1622,1653]
        id: Identifier[1622,1623] name="f"
        init: FunctionExpression[1626,1653] generator async
          typeParameters: TSTypeParameterDeclaration[1642,1645]
            params: TSTypeParameter[1643,1644]
              name: Identifier[1643,1644] name="T"
          returnType: TSTypeAnnotation[1647,1650]
            typeAnnotation: TSTypeReference[1649,1650]
              typeName: Identifier[1649,1650] name="b"
          body: BlockStatement[1651,1653]
  body[46]: BlockStatement[1657,1684]
    body: VariableDeclaration[1660,1682] kind="const"
      declarations: VariableDeclarator[1666,1681]
        id: Identifier[1666,1667] name="f"
        init: ArrowFunctionExpression[1670,1681] expression
          params: Identifier[1671,1675] name="a"
            typeAnnotation: TSTypeAnnotation[1672,1675]
              typeAnnotation: TSTypeReference[1674,1675]
                typeName: Identifier[1674,1675] name="b"
          body: Identifier[1680,1681] name="c"
  body[47]: BlockStatement[1685,1715]
    body: VariableDeclaration[1688,1713] kind="const"
      declarations: VariableDeclarator[1694,1712]
        id: Identifier[1694,1695] name="f"
        init: ArrowFunctionExpression[1698,1712] expression
          params: Identifier[1699,1703] name="a"
            typeAnnotation: TSTypeAnnotation[1700,1703]
              typeAnnotation: TSTypeReference[1702,1703]
                typeName: Identifier[1702,1703] name="b"
          returnType: TSTypeAnnotation[1704,1707]
            typeAnnotation: TSTypeReference[1706,1707]
              typeName: Identifier[1706,1707] name="c"
          body: Identifier[1711,1712] name="d"
  body[48]: BlockStatement[1716,1744]
    body: VariableDeclaration[1719,1742] kind="const"
      declarations: VariableDeclarator[1725,1741]
        id: Identifier[1725,1726] name="f"
        init: ArrowFunctionExpression[1729,1741] expression
          params: Identifier[1730,1735] name="a" optional
            typeAnnotation: TSTypeAnnotation[1732,1735]
              typeAnnotation: TSTypeReference[1734,1735]
                typeName: Identifier[1734,1735] name="b"
          body: Identifier[1740,1741] name="c"
  body[49]: BlockStatement[1745,1770]
    body: VariableDeclaration[1748,1768] kind="const"
      declarations: VariableDeclarator[1754,1767]
        id: Identifier[1754,1755] name="f"
        init: ArrowFunctionExpression[1758,1767] expression
          params: Identifier[1759,1761] name="a" optional
          body: Identifier[1766,1767] name="c"
  body[50]: BlockStatement[1771,1806]
    body: VariableDeclaration[1774,1804] kind="const"
      declarations: VariableDeclarator[1780,1803]
        id: Identifier[1780,1781] name="f"
        init: ArrowFunctionExpression[1784,1803] expression
          params[0]: AssignmentPattern[1785,1790]
            left: Identifier[1785,1786] name="a"
            right: Literal[1789,1790] value=1 raw="1"
          params[1]: Identifier[1792,1797] name="b" optional
            typeAnnotation: TSTypeAnnotation[1794,1797]
              typeAnnotation: TSTypeReference[1796,1797]
                typeName: Identifier[1796,1797] name="c"
          body: Identifier[1802,1803] name="d"
  body[51]: BlockStatement[1807,1839]
    body: VariableDeclaration[1810,1837] kind="const"
      declarations: VariableDeclarator[1816,1836]
        id: Identifier[1816,1817] name="f"
        init: ArrowFunctionExpression[1820,1836] expression
          params: RestElement[1821,1830]
            argument: Identifier[1824,1825] name="a"
            typeAnnotation: TSTypeAnnotation[1825,1830]
              typeAnnotation: TSArrayType[1827,1830]
                elementType: TSTypeReference[1827,1828]
                  typeName: Identifier[1827,1828] name="b"
          body: Identifier[1835,1836] name="c"
  body[52]: BlockStatement[1840,1871]
    body: VariableDeclaration[1843,1869] kind="const"
      declarations: VariableDeclarator[1849,1868]
        id: Identifier[1849,1850] name="f"
        init: ArrowFunctionExpression[1853,1868] expression
          params: ObjectPattern[1854,1862]
            properties: Property[1856,1857] shorthand kind="init"
              key: Identifier[1856,1857] name="a"
              value: Identifier[1856,1857] name="a"
            typeAnnotation: TSTypeAnnotation[1859,1862]
              typeAnnotation: TSTypeReference[1861,1862]
                typeName: Identifier[1861,1862] name="B"
          body: Identifier[1867,1868] name="c"
  body[53]: BlockStatement[1872,1908]
    body: VariableDeclaration[1875,1906] kind="const"
      declarations: VariableDeclarator[1881,1905]
        id: Identifier[1881,1882] name="f"
        init: ArrowFunctionExpression[1885,1905] expression
          params: AssignmentPattern[1886,1899]
            left: ObjectPattern[1886,1894]
              properties: Property[1888,1889] shorthand kind="init"
                key: Identifier[1888,1889] name="a"
                value: Identifier[1888,1889] name="a"
              typeAnnotation: TSTypeAnnotation[1891,1894]
                typeAnnotation: TSTypeReference[1893,1894]
                  typeName: Identifier[1893,1894] name="B"
            right: ObjectExpression[1897,1899]
          body: Identifier[1904,1905] name="c"
  body[54]: BlockStatement[1909,1938]
    body: VariableDeclaration[1912,1936] kind="const"
      declarations: VariableDeclarator[1918,1935]
        id: Identifier[1918,1919] name="f"
        init: ArrowFunctionExpression[1922,1935] expression
          params: ArrayPattern[1923,1929]
            elements: Identifier[1924,1925] name="a"
            typeAnnotation: TSTypeAnnotation[1926,1929]
              typeAnnotation: TSTypeReference[1928,1929]
                typeName: Identifier[1928,1929] name="B"
          body: Identifier[1934,1935] name="c"
  body[55]: BlockStatement[1939,1969]
    body: VariableDeclaration[1942,1967] kind="const"
      declarations: VariableDeclarator[1948,1966]
        id: Identifier[1948,1949] name="f"
        init: ArrowFunctionExpression[1952,1966] expression
          typeParameters: TSTypeParameterDeclaration[1952,1955]
            params: TSTypeParameter[1953,1954]
              name: Identifier[1953,1954] name="T"
          params: Identifier[1956,1960] name="a"
            typeAnnotation: TSTypeAnnotation[1957,1960]
              typeAnnotation: TSTypeReference[1959,1960]
                typeName: Identifier[1959,1960] name="T"
          body: Identifier[1965,1966] name="a"
  body[56]: BlockStatement[1970,2001]
    body: VariableDeclaration[1973,1999] kind="const"
      declarations: VariableDeclarator[1979,1998]
        id: Identifier[1979,1980] name="f"
        init: ArrowFunctionExpression[1983,1998] expression
          typeParameters: TSTypeParameterDeclaration[1983,1987]
            params: TSTypeParameter[1984,1985]
              name: Identifier[1984,1985] name="T"
          params: Identifier[1988,1992] name="a"
            typeAnnotation: TSTypeAnnotation[1989,1992]
              typeAnnotation: TSTypeReference[1991,1992]
                typeName: Identifier[1991,1992] name="T"
          body: Identifier[1997,1998] name="a"
  body[57]: BlockStatement[2002,2045]
    body: VariableDeclaration[2005,2043] kind="const"
      declarations: VariableDeclarator[2011,2042]
        id: Identifier[2011,2012] name="f"
        init: ArrowFunctionExpression[2015,2042] expression
          typeParameters: TSTypeParameterDeclaration[2015,2028]
            params: TSTypeParameter[2016,2027]
              name: Identifier[2016,2017] name="T"
              constraint: TSTypeReference[2026,2027]
                typeName: Identifier[2026,2027] name="U"
          params: Identifier[2029,2033] name="a"
            typeAnnotation: TSTypeAnnotation[2030,2033]
              typeAnnotation: TSTypeReference[2032,2033]
                typeName: Identifier[2032,2033] name="T"
          returnType: TSTypeAnnotation[2034,2037]
            typeAnnotation: TSTypeReference[2036,2037]
              typeName: Identifier[2036,2037] name="T"
          body: Identifier[2041,2042] name="a"
  body[58]: BlockStatement[2046,2082]
    body: VariableDeclaration[2049,2080] kind="const"
      declarations: VariableDeclarator[2055,2079]
        id: Identifier[2055,2056] name="f"
        init: ArrowFunctionExpression[2059,2079] expression
          typeParameters: TSTypeParameterDeclaration[2059,2068]
            params: TSTypeParameter[2060,2067] const
              name: Identifier[2066,2067] name="T"
          params: Identifier[2069,2073] name="a"
            typeAnnotation: TSTypeAnnotation[2070,2073]
              typeAnnotation: TSTypeReference[2072,2073]
                typeName: Identifier[2072,2073] name="T"
          body: Identifier[2078,2079] name="a"
  body[59]: BlockStatement[2083,2123]
    body: VariableDeclaration[2086,2121] kind="const"
      declarations: VariableDeclarator[2092,2120]
        id: Identifier[2092,2093] name="f"
        init: ArrowFunctionExpression[2096,2120] expression
          typeParameters: TSTypeParameterDeclaration[2096,2106]
            params[0]: TSTypeParameter[2097,2098]
              name: Identifier[2097,2098] name="T"
            params[1]: TSTypeParameter[2100,2105]
              name: Identifier[2100,2101] name="U"
              default: TSTypeReference[2104,2105]
                typeName: Identifier[2104,2105] name="T"
          params: Identifier[2107,2111] name="a"
            typeAnnotation: TSTypeAnnotation[2108,2111]
              typeAnnotation: TSTypeReference[2110,2111]
                typeName: Identifier[2110,2111] name="T"
          returnType: TSTypeAnnotation[2112,2115]
            typeAnnotation: TSTypeReference[2114,2115]
              typeName: Identifier[2114,2115] name="U"
          body: Identifier[2119,2120] name="a"
  body[60]: BlockStatement[2124,2157]
    body: VariableDeclaration[2127,2155] kind="const"
      declarations: VariableDeclarator[2133,2154]
        id: Identifier[2133,2134] name="f"
        init: ArrowFunctionExpression[2137,2154] expression async
          params: Identifier[2144,2148] name="a"
            typeAnnotation: TSTypeAnnotation[2145,2148]
              typeAnnotation: TSTypeReference[2147,2148]
                typeName: Identifier[2147,2148] name="b"
          body: Identifier[2153,2154] name="c"
  body[61]: BlockStatement[2158,2203]
    body: VariableDeclaration[2161,2201] kind="const"
      declarations: VariableDeclarator[2167,2200]
        id: Identifier[2167,2168] name="f"
        init: ArrowFunctionExpression[2171,2200] expression async
          params: Identifier[2178,2182] name="a"
            typeAnnotation: TSTypeAnnotation[2179,2182]
              typeAnnotation: TSTypeReference[2181,2182]
                typeName: Identifier[2181,2182] name="b"
          returnType: TSTypeAnnotation[2183,2195]
            typeAnnotation: TSTypeReference[2185,2195]
              typeName: Identifier[2185,2192] name="Promise"
              typeArguments: TSTypeParameterInstantiation[2192,2195]
                params: TSTypeReference[2193,2194]
                  typeName: Identifier[2193,2194] name="c"
          body: Identifier[2199,2200] name="d"
  body[62]: BlockStatement[2204,2240]
    body: VariableDeclaration[2207,2238] kind="const"
      declarations: VariableDeclarator[2213,2237]
        id: Identifier[2213,2214] name="f"
        init: ArrowFunctionExpression[2217,2237] expression async
          typeParameters: TSTypeParameterDeclaration[2223,2226]
            params: TSTypeParameter[2224,2225]
              name: Identifier[2224,2225] name="T"
          params: Identifier[2227,2231] name="a"
            typeAnnotation: TSTypeAnnotation[2228,2231]
              typeAnnotation: TSTypeReference[2230,2231]
                typeName: Identifier[2230,2231] name="T"
          body: Identifier[2236,2237] name="a"
  body[63]: BlockStatement[2241,2290]
    body: VariableDeclaration[2244,2288] kind="const"
      declarations: VariableDeclarator[2250,2287]
        id: Identifier[2250,2251] name="f"
        init: ArrowFunctionExpression[2254,2287] expression async
          typeParameters: TSTypeParameterDeclaration[2260,2264]
            params: TSTypeParameter[2261,2262]
              name: Identifier[2261,2262] name="T"
          params: Identifier[2265,2269] name="a"
            typeAnnotation: TSTypeAnnotation[2266,2269]
              typeAnnotation: TSTypeReference[2268,2269]
                typeName: Identifier[2268,2269] name="T"
          returnType: TSTypeAnnotation[2270,2282]
            typeAnnotation: TSTypeReference[2272,2282]
              typeName: Identifier[2272,2279] name="Promise"
              typeArguments: TSTypeParameterInstantiation[2279,2282]
                params: TSTypeReference[2280,2281]
                  typeName: Identifier[2280,2281] name="T"
          body: Identifier[2286,2287] name="a"
  body[64]: BlockStatement[2291,2319]
    body: VariableDeclaration[2294,2317] kind="const"
      declarations: VariableDeclarator[2300,2316]
        id: Identifier[2300,2301] name="f"
        init: ArrowFunctionExpression[2304,2316] expression async
          params: Identifier[2310,2311] name="a"
          body: Identifier[2315,2316] name="a"
  body[65]: BlockStatement[2320,2352]
    body: VariableDeclaration[2323,2350] kind="const"
      declarations: VariableDeclarator[2329,2349]
        id: Identifier[2329,2330] name="f"
        init: ArrowFunctionExpression[2333,2349] expression
          params: Identifier[2334,2335] name="a"
          returnType: TSTypeAnnotation[2336,2344]
            typeAnnotation: TSTypePredicate[2338,2344]
              parameterName: Identifier[2338,2339] name="a"
              typeAnnotation: TSTypeAnnotation[2343,2344]
                typeAnnotation: TSTypeReference[2343,2344]
                  typeName: Identifier[2343,2344] name="b"
          body: Identifier[2348,2349] name="c"
  body[66]: BlockStatement[2353,2388]
    body: VariableDeclaration[2356,2386] kind="const"
      declarations: VariableDeclarator[2362,2385]
        id: Identifier[2362,2363] name="f"
        init: ArrowFunctionExpression[2366,2385] expression
          params: Identifier[2367,2368] name="a"
          returnType: TSTypeAnnotation[2369,2380]
            typeAnnotation: TSTypePredicate[2371,2380] asserts
              parameterName: Identifier[2379,2380] name="a"
          body: Identifier[2384,2385] name="c"
  body[67]: BlockStatement[2389,2430]
    body: VariableDeclaration[2392,2428] kind="const"
      declarations: VariableDeclarator[2398,2427]
        id: Identifier[2398,2399] name="f"
        init: ArrowFunctionExpression[2402,2427]
          params: Identifier[2403,2404] name="a"
          returnType: TSTypeAnnotation[2405,2421]
            typeAnnotation: TSTypePredicate[2407,2421] asserts
              parameterName: Identifier[2415,2416] name="a"
              typeAnnotation: TSTypeAnnotation[2420,2421]
                typeAnnotation: TSTypeReference[2420,2421]
                  typeName: Identifier[2420,2421] name="b"
          body: BlockStatement[2425,2427]
  body[68]: BlockStatement[2431,2461]
    body: VariableDeclaration[2434,2459] kind="const"
      declarations: VariableDeclarator[2440,2458]
        id: Identifier[2440,2441] name="f"
        init: ArrowFunctionExpression[2444,2458]
          returnType: TSTypeAnnotation[2446,2452]
            typeAnnotation: TSVoidKeyword[2448,2452]
          body: BlockStatement[2456,2458]
  body[69]: BlockStatement[2462,2504]
    body: VariableDeclaration[2465,2502] kind="const"
      declarations: VariableDeclarator[2471,2501]
        id: Identifier[2471,2472] name="f"
        init: ArrowFunctionExpression[2475,2501] expression
          returnType: TSTypeAnnotation[2477,2487]
            typeAnnotation: TSTypeLiteral[2479,2487]
              members: TSPropertySignature[2481,2485]
                key: Identifier[2481,2482] name="a"
                typeAnnotation: TSTypeAnnotation[2482,2485]
                  typeAnnotation: TSTypeReference[2484,2485]
                    typeName: Identifier[2484,2485] name="b"
          body: ObjectExpression[2492,2500]
            properties: Property[2494,2498] kind="init"
              key: Identifier[2494,2495] name="a"
              value: Literal[2497,2498] value=1 raw="1"
  body[70]: BlockStatement[2505,2536]
    body: VariableDeclaration[2508,2534] kind="const"
      declarations: VariableDeclarator[2514,2533]
        id: Identifier[2514,2515] name="f"
        init: ArrowFunctionExpression[2518,2533] expression
          returnType: TSTypeAnnotation[2520,2528]
            typeAnnotation: TSTupleType[2522,2528]
              elementTypes[0]: TSTypeReference[2523,2524]
                typeName: Identifier[2523,2524] name="a"
              elementTypes[1]: TSTypeReference[2526,2527]
                typeName: Identifier[2526,2527] name="b"
          body: Identifier[2532,2533] name="c"
  body[71]: BlockStatement[2537,2565]
    body: VariableDeclaration[2540,2563] kind="const"
      declarations: VariableDeclarator[2546,2562]
        id: Identifier[2546,2547] name="f"
        init: ArrowFunctionExpression[2550,2562] expression
          returnType: TSTypeAnnotation[2552,2557]
            typeAnnotation: TSLiteralType[2554,2557]
              literal: Literal[2554,2557] value="a" raw="\"a\""
          body: Identifier[2561,2562] name="c"
  body[72]: BlockStatement[2566,2598]
    body: VariableDeclaration[2569,2596] kind="const"
      declarations: VariableDeclarator[2575,2595]
        id: Identifier[2575,2576] name="f"
        init: ArrowFunctionExpression[2579,2595] expression
          body: ArrowFunctionExpression[2585,2595] expression
            returnType: TSTypeAnnotation[2587,2590]
              typeAnnotation: TSTypeReference[2589,2590]
                typeName: Identifier[2589,2590] name="a"
            body: Identifier[2594,2595] name="b"
  body[73]: BlockStatement[2599,2632]
    body: VariableDeclaration[2602,2630] kind="const"
      declarations: VariableDeclarator[2608,2629]
        id: Identifier[2608,2609] name="f"
        init: ArrowFunctionExpression[2612,2629] expression
          params: Identifier[2613,2623] name="a"
            typeAnnotation: TSTypeAnnotation[2614,2623]
              typeAnnotation: TSFunctionType[2616,2623]
                returnType: TSTypeAnnotation[2619,2623]
                  typeAnnotation: TSTypeReference[2622,2623]
                    typeName: Identifier[2622,2623] name="b"
          body: Identifier[2628,2629] name="c"
  body[74]: BlockStatement[2633,2677]
    body: VariableDeclaration[2636,2675] kind="const"
      declarations: VariableDeclarator[2642,2674]
        id: Identifier[2642,2643] name="f"
        init: ArrowFunctionExpression[2646,2674] expression
          params[0]: Identifier[2647,2651] name="a"
            typeAnnotation: TSTypeAnnotation[2648,2651]
              typeAnnotation: TSTypeReference[2650,2651]
                typeName: Identifier[2650,2651] name="b"
          params[1]: AssignmentPattern[2653,2668]
            left: Identifier[2653,2654] name="c"
            right: ArrowFunctionExpression[2657,2668] expression
              params: Identifier[2658,2662] name="d"
                typeAnnotation: TSTypeAnnotation[2659,2662]
                  typeAnnotation: TSTypeReference[2661,2662]
                    typeName: Identifier[2661,2662] name="e"
              body: Identifier[2667,2668] name="f"
          body: Identifier[2673,2674] name="g"
  body[75]: BlockStatement[2678,2706]
    body: VariableDeclaration[2681,2704] kind="const"
      declarations: VariableDeclarator[2687,2703]
        id: Identifier[2687,2688] name="f"
        init: ArrowFunctionExpression[2691,2703] expression
          params: Identifier[2692,2696] name="a"
            typeAnnotation: TSTypeAnnotation[2693,2696]
              typeAnnotation: TSTypeReference[2695,2696]
                typeName: Identifier[2695,2696] name="b"
          body: Identifier[2702,2703] name="c"
  body[76]: BlockStatement[2707,2749]
    body: VariableDeclaration[2710,2747] kind="const"
      declarations: VariableDeclarator[2716,2746]
        id: Identifier[2716,2717] name="f"
        init: ArrowFunctionExpression[2720,2746] expression
          params[0]: Identifier[2721,2732] name="a"
            typeAnnotation: TSTypeAnnotation[2722,2732]
              typeAnnotation: TSTypeLiteral[2724,2732]
                members: TSPropertySignature[2726,2730]
                  key: Identifier[2726,2727] name="b"
                  typeAnnotation: TSTypeAnnotation[2727,2730]
                    typeAnnotation: TSTypeReference[2729,2730]
                      typeName: Identifier[2729,2730] name="c"
          params[1]: Identifier[2734,2740] name="d"
            typeAnnotation: TSTypeAnnotation[2735,2740]
              typeAnnotation: TSTupleType[2737,2740]
                elementTypes: TSTypeReference[2738,2739]
                  typeName: Identifier[2738,2739] name="e"
          body: Identifier[2745,2746] name="f"
  body[77]: ExpressionStatement[2750,2767]
    expression: ConditionalExpression[2750,2766]
      test: Identifier[2750,2751] name="a"
      consequent: Identifier[2755,2756] name="b"
      alternate: ArrowFunctionExpression[2760,2766] expression
        params: Identifier[2760,2761] name="c"
        body: Identifier[2765,2766] name="d"
  body[78]: ExpressionStatement[2768,2788]
    expression: ConditionalExpression[2768,2787]
      test: Identifier[2768,2769] name="a"
      consequent: ArrowFunctionExpression[2772,2783] expression
        params: Identifier[2773,2774] name="b"
        returnType: TSTypeAnnotation[2775,2778]
          typeAnnotation: TSTypeReference[2777,2778]
            typeName: Identifier[2777,2778] name="c"
        body: Identifier[2782,2783] name="d"
      alternate: Identifier[2786,2787] name="e"
  body[79]: ExpressionStatement[2789,2804]
    expression: ConditionalExpression[2789,2803]
      test: Identifier[2789,2790] name="a"
      consequent: SequenceExpression[2794,2798]
        expressions[0]: Identifier[2794,2795] name="b"
        expressions[1]: Identifier[2797,2798] name="c"
      alternate: Identifier[2802,2803] name="d"
  body[80]: ExpressionStatement[2805,2822]
    expression: ConditionalExpression[2805,2821]
      test: Identifier[2805,2806] name="a"
      consequent: ArrowFunctionExpression[2809,2817] expression
        params: Identifier[2810,2811] name="b"
        body: Identifier[2816,2817] name="c"
      alternate: Identifier[2820,2821] name="d"
  body[81]: ExpressionStatement[2823,2853]
    expression: ConditionalExpression[2823,2852]
      test: Identifier[2823,2824] name="a"
      consequent: ArrowFunctionExpression[2827,2838] expression
        params: Identifier[2828,2829] name="b"
        returnType: TSTypeAnnotation[2830,2833]
          typeAnnotation: TSTypeReference[2832,2833]
            typeName: Identifier[2832,2833] name="c"
        body: Identifier[2837,2838] name="d"
      alternate: ArrowFunctionExpression[2841,2852] expression
        params: Identifier[2842,2843] name="e"
        returnType: TSTypeAnnotation[2844,2847]
          typeAnnotation: TSTypeReference[2846,2847]
            typeName: Identifier[2846,2847] name="f"
        body: Identifier[2851,2852] name="g"
  body[82]: ExpressionStatement[2854,2889]
    expression: ConditionalExpression[2854,2888]
      test: Identifier[2854,2855] name="a"
      consequent: ArrowFunctionExpression[2858,2884] expression async
        params: Identifier[2865,2866] name="b"
        returnType: TSTypeAnnotation[2867,2879]
          typeAnnotation: TSTypeReference[2869,2879]
            typeName: Identifier[2869,2876] name="Promise"
            typeArguments: TSTypeParameterInstantiation[2876,2879]
              params: TSTypeReference[2877,2878]
                typeName: Identifier[2877,2878] name="c"
        body: Identifier[2883,2884] name="d"
      alternate: Identifier[2887,2888] name="e"
  body[83]: ExpressionStatement[2890,2913]
    expression: ConditionalExpression[2890,2912]
      test: Identifier[2890,2891] name="a"
      consequent: Identifier[2895,2896] name="b"
      alternate: ArrowFunctionExpression[2900,2912] expression
        params: Identifier[2901,2902] name="c"
        returnType: TSTypeAnnotation[2904,2907]
          typeAnnotation: TSTypeReference[2906,2907]
            typeName: Identifier[2906,2907] name="d"
        body: Identifier[2911,2912] name="e"
  body[84]: ExpressionStatement[2914,2933]
    expression: ConditionalExpression[2914,2932]
      test: Identifier[2914,2915] name="a"
      consequent: ObjectExpression[2918,2928]
        properties: Property[2920,2926] kind="init"
          key: Identifier[2920,2921] name="b"
          value: Identifier[2924,2925] name="c"
      alternate: Identifier[2931,2932] name="d"
  body[85]: ExpressionStatement[2934,2960]
    expression: ConditionalExpression[2934,2959]
      test: Identifier[2934,2935] name="a"
      consequent: AssignmentExpression[2939,2954] operator="="
        left: Identifier[2939,2940] name="b"
        right: ArrowFunctionExpression[2943,2954] expression
          params: Identifier[2944,2948] name="c"
            typeAnnotation: TSTypeAnnotation[2945,2948]
              typeAnnotation: TSTypeReference[2947,2948]
                typeName: Identifier[2947,2948] name="d"
          body: Identifier[2953,2954] name="e"
      alternate: Identifier[2958,2959] name="f"
  body[86]: ExpressionStatement[2961,2984]
    expression: ConditionalExpression[2961,2983]
      test: Identifier[2961,2962] name="a"
      consequent: ArrowFunctionExpression[2965,2979] expression
        params[0]: Identifier[2966,2967] name="b"
        params[1]: Identifier[2969,2970] name="c"
        returnType: TSTypeAnnotation[2971,2974]
          typeAnnotation: TSTypeReference[2973,2974]
            typeName: Identifier[2973,2974] name="d"
        body: Identifier[2978,2979] name="e"
      alternate: Identifier[2982,2983] name="f"
  body[87]: ExpressionStatement[2985,3007]
    expression: ConditionalExpression[2985,3006]
      test: Identifier[2985,2986] name="a"
      consequent: ArrowFunctionExpression[2990,3001] expression
        params: Identifier[2991,2992] name="b"
        returnType: TSTypeAnnotation[2993,2996]
          typeAnnotation: TSTypeReference[2995,2996]
            typeName: Identifier[2995,2996] name="c"
        body: Identifier[3000,3001] name="d"
      alternate: Identifier[3005,3006] name="e"
  body[88]: ExpressionStatement[3008,3032]
    expression: ConditionalExpression[3008,3031]
      test: Identifier[3008,3009] name="a"
      consequent: ConditionalExpression[3012,3025]
        test: Identifier[3012,3013] name="b"
        consequent: Identifier[3017,3018] name="c"
        alternate: Identifier[3023,3024] name="d"
      alternate: Identifier[3029,3030] name="e"
  body[89]: ExpressionStatement[3033,3063]
    expression: ConditionalExpression[3033,3062]
      test: Identifier[3033,3034] name="a"
      consequent: ConditionalExpression[3037,3058]
        test: Identifier[3037,3038] name="b"
        consequent: Identifier[3042,3043] name="c"
        alternate: ArrowFunctionExpression[3047,3058] expression
          params: Identifier[3048,3049] name="d"
          returnType: TSTypeAnnotation[3050,3053]
            typeAnnotation: TSTypeReference[3052,3053]
              typeName: Identifier[3052,3053] name="e"
          body: Identifier[3057,3058] name="f"
      alternate: Identifier[3061,3062] name="g"
  body[90]: ExpressionStatement[3064,3090]
    expression: ConditionalExpression[3064,3089]
      test: Identifier[3064,3065] name="a"
      consequent: ArrowFunctionExpression[3068,3085] expression
        typeParameters: TSTypeParameterDeclaration[3068,3071]
          params: TSTypeParameter[3069,3070]
            name: Identifier[3069,3070] name="T"
        params: Identifier[3072,3076] name="b"
          typeAnnotation: TSTypeAnnotation[3073,3076]
            typeAnnotation: TSTypeReference[3075,3076]
              typeName: Identifier[3075,3076] name="T"
        returnType: TSTypeAnnotation[3077,3080]
          typeAnnotation: TSTypeReference[3079,3080]
            typeName: Identifier[3079,3080] name="c"
        body: Identifier[3084,3085] name="d"
      alternate: Identifier[3088,3089] name="e"
  body[91]: ExpressionStatement[3091,3116]
    expression: ConditionalExpression[3091,3115]
      test: Identifier[3091,3092] name="a"
      consequent: ArrowFunctionExpression[3095,3111] expression
        params: Identifier[3095,3096] name="x"
        body: ArrowFunctionExpression[3100,3111] expression
          params: Identifier[3101,3102] name="y"
          returnType: TSTypeAnnotation[3103,3106]
            typeAnnotation: TSTypeReference[3105,3106]
              typeName: Identifier[3105,3106] name="z"
          body: Identifier[3110,3111] name="w"
      alternate: Identifier[3114,3115] name="v"
  body[92]: ExpressionStatement[3117,3132]
    expression: ConditionalExpression[3117,3131]
      test: Identifier[3117,3118] name="a"
      consequent: CallExpression[3121,3127]
        callee: Identifier[3122,3123] name="b"
        arguments: Identifier[3125,3126] name="c"
      alternate: Identifier[3130,3131] name="d"
  body[93]: ExpressionStatement[3133,3145]
    expression: ArrowFunctionExpression[3133,3144] expression
      params: Identifier[3134,3138] name="a"
        typeAnnotation: TSTypeAnnotation[3135,3138]
          typeAnnotation: TSTypeReference[3137,3138]
            typeName: Identifier[3137,3138] name="b"
      body: Identifier[3143,3144] name="c"
  body[94]: ExpressionStatement[3146,3163]
    expression: CallExpression[3146,3162]
      callee: ArrowFunctionExpression[3147,3158] expression
        params: Identifier[3148,3152] name="a"
          typeAnnotation: TSTypeAnnotation[3149,3152]
            typeAnnotation: TSTypeReference[3151,3152]
              typeName: Identifier[3151,3152] name="b"
        body: Identifier[3157,3158] name="c"
      arguments: Identifier[3160,3161] name="d"
  body[95]: ExpressionStatement[3164,3192]
    expression: CallExpression[3164,3191]
      callee: Identifier[3164,3165] name="f"
      arguments[0]: ArrowFunctionExpression[3166,3177] expression
        params: Identifier[3167,3171] name="a"
          typeAnnotation: TSTypeAnnotation[3168,3171]
            typeAnnotation: TSTypeReference[3170,3171]
              typeName: Identifier[3170,3171] name="b"
        body: Identifier[3176,3177] name="c"
      arguments[1]: ArrowFunctionExpression[3179,3190] expression
        params: Identifier[3180,3181] name="d"
        returnType: TSTypeAnnotation[3182,3185]
          typeAnnotation: TSTypeReference[3184,3185]
            typeName: Identifier[3184,3185] name="e"
        body: Identifier[3189,3190] name="f"
  body[96]: ExpressionStatement[3193,3212]
    expression: CallExpression[3193,3211]
      callee: Identifier[3193,3194] name="f"
      arguments[0]: Identifier[3195,3196] name="a"
      arguments[1]: ArrowFunctionExpression[3198,3210] expression
        params: Identifier[3199,3204] name="b" optional
          typeAnnotation: TSTypeAnnotation[3201,3204]
            typeAnnotation: TSTypeReference[3203,3204]
              typeName: Identifier[3203,3204] name="c"
        body: Identifier[3209,3210] name="d"
  body[97]: ExpressionStatement[3213,3237]
    expression: NewExpression[3213,3236]
      callee: Identifier[3217,3220] name="Foo"
      arguments: ArrowFunctionExpression[3221,3235] expression
        params: Identifier[3222,3226] name="a"
          typeAnnotation: TSTypeAnnotation[3223,3226]
            typeAnnotation: TSTypeReference[3225,3226]
              typeName: Identifier[3225,3226] name="b"
        returnType: TSTypeAnnotation[3227,3230]
          typeAnnotation: TSTypeReference[3229,3230]
            typeName: Identifier[3229,3230] name="c"
        body: Identifier[3234,3235] name="d"
  body[98]: ExpressionStatement[3238,3265]
    expression: ArrayExpression[3238,3264]
      elements[0]: ArrowFunctionExpression[3239,3250] expression
        params: Identifier[3240,3244] name="a"
          typeAnnotation: TSTypeAnnotation[3241,3244]
            typeAnnotation: TSTypeReference[3243,3244]
              typeName: Identifier[3243,3244] name="b"
        body: Identifier[3249,3250] name="c"
      elements[1]: ArrowFunctionExpression[3252,3263] expression
        params: Identifier[3253,3254] name="d"
        returnType: TSTypeAnnotation[3255,3258]
          typeAnnotation: TSTypeReference[3257,3258]
            typeName: Identifier[3257,3258] name="e"
        body: Identifier[3262,3263] name="f"
  body[99]: ExpressionStatement[3266,3303]
    expression: ObjectExpression[3267,3301]
      properties[0]: Property[3269,3283] kind="init"
        key: Identifier[3269,3270] name="a"
        value: ArrowFunctionExpression[3272,3283] expression
          params: Identifier[3273,3277] name="b"
            typeAnnotation: TSTypeAnnotation[3274,3277]
              typeAnnotation: TSTypeReference[3276,3277]
                typeName: Identifier[3276,3277] name="c"
          body: Identifier[3282,3283] name="d"
      properties[1]: Property[3285,3299] kind="init"
        key: Identifier[3285,3286] name="e"
        value: ArrowFunctionExpression[3288,3299] expression
          params: Identifier[3289,3290] name="f"
          returnType: TSTypeAnnotation[3291,3294]
            typeAnnotation: TSTypeReference[3293,3294]
              typeName: Identifier[3293,3294] name="g"
          body: Identifier[3298,3299] name="h"
  body[100]: ExpressionStatement[3304,3410]
    expression: ObjectExpression[3305,3408]
      properties[0]: Property[3307,3320] method kind="init"
        key: Identifier[3307,3308] name="a"
        value: FunctionExpression[3308,3320]
          params: Identifier[3309,3313] name="b"
            typeAnnotation: TSTypeAnnotation[3310,3313]
              typeAnnotation: TSTypeReference[3312,3313]
                typeName: Identifier[3312,3313] name="c"
          returnType: TSTypeAnnotation[3314,3317]
            typeAnnotation: TSTypeReference[3316,3317]
              typeName: Identifier[3316,3317] name="d"
          body: BlockStatement[3318,3320]
      properties[1]: Property[3322,3353] method kind="init"
        key: Identifier[3328,3329] name="e"
        value: FunctionExpression[3329,3353] async
          typeParameters: TSTypeParameterDeclaration[3329,3332]
            params: TSTypeParameter[3330,3331]
              name: Identifier[3330,3331] name="T"
          params: Identifier[3333,3337] name="f"
            typeAnnotation: TSTypeAnnotation[3334,3337]
              typeAnnotation: TSTypeReference[3336,3337]
                typeName: Identifier[3336,3337] name="T"
          returnType: TSTypeAnnotation[3338,3350]
            typeAnnotation: TSTypeReference[3340,3350]
              typeName: Identifier[3340,3347] name="Promise"
              typeArguments: TSTypeParameterInstantiation[3347,3350]
                params: TSTypeReference[3348,3349]
                  typeName: Identifier[3348,3349] name="T"
          body: BlockStatement[3351,3353]
      properties[2]: Property[3355,3365] method kind="init"
        key: Identifier[3356,3357] name="g"
        value: FunctionExpression[3357,3365] generator
          returnType: TSTypeAnnotation[3359,3362]
            typeAnnotation: TSTypeReference[3361,3362]
              typeName: Identifier[3361,3362] name="h"
          body: BlockStatement[3363,3365]
      properties[3]: Property[3367,3390] kind="get"
        key: Identifier[3371,3372] name="i"
        value: FunctionExpression[3372,3390]
          returnType: TSTypeAnnotation[3374,3377]
            typeAnnotation: TSTypeReference[3376,3377]
              typeName: Identifier[3376,3377] name="j"
          body: BlockStatement[3378,3390]
            body: ReturnStatement[3380,3388]
              argument: Literal[3387,3388] value=1 raw="1"
      properties[4]: Property[3392,3406] kind="set"
        key: Identifier[3396,3397] name="i"
        value: FunctionExpression[3397,3406]
          params: Identifier[3398,3402] name="k"
            typeAnnotation: TSTypeAnnotation[3399,3402]
              typeAnnotation: TSTypeReference[3401,3402]
                typeName: Identifier[3401,3402] name="l"
          body: BlockStatement[3404,3406]
  body[101]: ExpressionStatement[3411,3464]
    expression: ObjectExpression[3412,3462]
      properties[0]: Property[3414,3423] method kind="init"
        key: Identifier[3414,3415] name="a"
        value: FunctionExpression[3415,3423]
          typeParameters: TSTypeParameterDeclaration[3415,3418]
            params: TSTypeParameter[3416,3417]
              name: Identifier[3416,3417] name="T"
          body: BlockStatement[3421,3423]
      properties[1]: Property[3425,3436] computed method kind="init"
        key: Identifier[3426,3427] name="b"
        value: FunctionExpression[3428,3436]
          typeParameters: TSTypeParameterDeclaration[3428,3431]
            params: TSTypeParameter[3429,3430]
              name: Identifier[3429,3430] name="T"
          body: BlockStatement[3434,3436]
      properties[2]: Property[3438,3449] method kind="init"
        key: Literal[3438,3441] value="c" raw="\"c\""
        value: FunctionExpression[3441,3449]
          typeParameters: TSTypeParameterDeclaration[3441,3444]
            params: TSTypeParameter[3442,3443]
              name: Identifier[3442,3443] name="T"
          body: BlockStatement[3447,3449]
      properties[3]: Property[3451,3460] method kind="init"
        key: Literal[3451,3452] value=1 raw="1"
        value: FunctionExpression[3452,3460]
          typeParameters: TSTypeParameterDeclaration[3452,3455]
            params: TSTypeParameter[3453,3454]
              name: Identifier[3453,3454] name="T"
          body: BlockStatement[3458,3460]
  body[102]: ExpressionStatement[3465,3546]
    expression: ObjectExpression[3466,3544]
      properties[0]: Property[3468,3474] kind="init"
        key: Identifier[3468,3471] name="get"
        value: Literal[3473,3474] value=1 raw="1"
      properties[1]: Property[3476,3482] kind="init"
        key: Identifier[3476,3479] name="set"
        value: Literal[3481,3482] value=2 raw="2"
      properties[2]: Property[3484,3492] kind="init"
        key: Identifier[3484,3489] name="async"
        value: Literal[3491,3492] value=3 raw="3"
      properties[3]: Property[3494,3501] kind="init"
        key: Identifier[3494,3498] name="type"
        value: Literal[3500,3501] value=4 raw="4"
      properties[4]: Property[3503,3514] method kind="init"
        key: Identifier[3503,3506] name="get"
        value: FunctionExpression[3506,3514]
          typeParameters: TSTypeParameterDeclaration[3506,3509]
            params: TSTypeParameter[3507,3508]
              name: Identifier[3507,3508] name="T"
          body: BlockStatement[3512,3514]
      properties[5]: Property[3516,3527] method kind="init"
        key: Identifier[3516,3519] name="set"
        value: FunctionExpression[3519,3527]
          typeParameters: TSTypeParameterDeclaration[3519,3522]
            params: TSTypeParameter[3520,3521]
              name: Identifier[3520,3521] name="T"
          body: BlockStatement[3525,3527]
      properties[6]: Property[3529,3542] method kind="init"
        key: Identifier[3529,3534] name="async"
        value: FunctionExpression[3534,3542]
          typeParameters: TSTypeParameterDeclaration[3534,3537]
            params: TSTypeParameter[3535,3536]
              name: Identifier[3535,3536] name="T"
          body: BlockStatement[3540,3542]
  body[103]: ExpressionStatement[3547,3573]
    expression: ObjectExpression[3548,3571]
      properties: Property[3550,3569] method kind="init"
        key: Identifier[3557,3558] name="a"
        value: FunctionExpression[3558,3569] generator async
          typeParameters: TSTypeParameterDeclaration[3558,3561]
            params: TSTypeParameter[3559,3560]
              name: Identifier[3559,3560] name="T"
          returnType: TSTypeAnnotation[3563,3566]
            typeAnnotation: TSTypeReference[3565,3566]
              typeName: Identifier[3565,3566] name="b"
          body: BlockStatement[3567,3569]
  body[104]: ExpressionStatement[3574,3584]
    expression: CallExpression[3574,3583]
      callee: Identifier[3574,3579] name="async"
      arguments: Identifier[3581,3582] name="a"
  body[105]: ExpressionStatement[3585,3597]
    expression: CallExpression[3585,3596]
      callee: Identifier[3585,3590] name="async"
      arguments[0]: Identifier[3591,3592] name="a"
      arguments[1]: Identifier[3594,3595] name="b"
  body[106]: ExpressionStatement[3598,3610]
    expression: CallExpression[3598,3609]
      callee: Identifier[3598,3603] name="async"
      typeArguments: TSTypeParameterInstantiation[3603,3606]
        params: TSTypeReference[3604,3605]
          typeName: Identifier[3604,3605] name="T"
      arguments: Identifier[3607,3608] name="a"
  body[107]: ExpressionStatement[3611,3621]
    expression: BinaryExpression[3611,3620] operator="<"
      left: Identifier[3611,3616] name="async"
      right: Identifier[3619,3620] name="b"
  body[108]: ExpressionStatement[3622,3638]
    expression: CallExpression[3622,3637]
      callee: Identifier[3622,3627] name="async"
      typeArguments: TSTypeParameterInstantiation[3628,3633]
        params: TSTypeReference[3630,3631]
          typeName: Identifier[3630,3631] name="b"
      arguments: Identifier[3635,3636] name="c"
  body[109]: ExpressionStatement[3639,3653]
    expression: BinaryExpression[3639,3652] operator=">"
      left: BinaryExpression[3639,3648] operator="<"
        left: Identifier[3639,3644] name="async"
        right: Identifier[3647,3648] name="b"
      right: Identifier[3651,3652] name="c"
  body[110]: BlockStatement[3654,3694]
    body: VariableDeclaration[3657,3692] kind="const"
      declarations: VariableDeclarator[3663,3691]
        id: Identifier[3663,3664] name="f"
        init: FunctionExpression[3667,3691] async
          params: Identifier[3683,3687] name="a"
            typeAnnotation: TSTypeAnnotation[3684,3687]
              typeAnnotation: TSTypeReference[3686,3687]
                typeName: Identifier[3686,3687] name="b"
          body: BlockStatement[3689,3691]
  body[111]: ForStatement[3695,3727]
    init: VariableDeclaration[3700,3721] kind="const"
      declarations: VariableDeclarator[3706,3721]
        id: Identifier[3706,3707] name="a"
        init: ArrowFunctionExpression[3710,3721] expression
          params: Identifier[3711,3712] name="b"
          returnType: TSTypeAnnotation[3713,3716]
            typeAnnotation: TSTypeReference[3715,3716]
              typeName: Identifier[3715,3716] name="c"
          body: Identifier[3720,3721] name="d"
    body: BlockStatement[3725,3727]
  body[112]: ExpressionStatement[3728,3762]
    expression: CallExpression[3728,3761]
      callee: ArrowFunctionExpression[3729,3758] expression async
        params: Identifier[3736,3740] name="a"
          typeAnnotation: TSTypeAnnotation[3737,3740]
            typeAnnotation: TSTypeReference[3739,3740]
              typeName: Identifier[3739,3740] name="b"
        returnType: TSTypeAnnotation[3741,3753]
          typeAnnotation: TSTypeReference[3743,3753]
            typeName: Identifier[3743,3750] name="Promise"
            typeArguments: TSTypeParameterInstantiation[3750,3753]
              params: TSTypeReference[3751,3752]
                typeName: Identifier[3751,3752] name="c"
        body: Identifier[3757,3758] name="d"
  body[113]: ExpressionStatement[3763,3783]
    expression: CallExpression[3763,3782]
      callee: ArrowFunctionExpression[3764,3778] expression
        typeParameters: TSTypeParameterDeclaration[3764,3767]
          params: TSTypeParameter[3765,3766]
            name: Identifier[3765,3766] name="T"
        params: Identifier[3768,3772] name="a"
          typeAnnotation: TSTypeAnnotation[3769,3772]
            typeAnnotation: TSTypeReference[3771,3772]
              typeName: Identifier[3771,3772] name="T"
        body: Identifier[3777,3778] name="a"
      arguments: Literal[3780,3781] value=1 raw="1"
  body[114]: BlockStatement[3784,3817]
    body: FunctionDeclaration[3787,3815]
      id: Identifier[3796,3797] name="f"
      params: AssignmentPattern[3798,3811]
        left: Identifier[3798,3802] name="a"
          typeAnnotation: TSTypeAnnotation[3799,3802]
            typeAnnotation: TSTypeReference[3801,3802]
              typeName: Identifier[3801,3802] name="b"
        right: TSAsExpression[3805,3811]
          expression: Identifier[3805,3806] name="c"
          typeAnnotation: TSTypeReference[3810,3811]
            typeName: Identifier[3810,3811] name="d"
      body: BlockStatement[3813,3815]
  body[115]: BlockStatement[3818,3890]
    body: FunctionDeclaration[3821,3888]
      id: Identifier[3830,3831] name="f"
      params[0]: AssignmentPattern[3832,3860]
        left: Identifier[3832,3848] name="a"
          typeAnnotation: TSTypeAnnotation[3833,3848]
            typeAnnotation: TSUnionType[3835,3848]
              types[0]: TSTypeReference[3835,3836]
                typeName: Identifier[3835,3836] name="b"
              types[1]: TSUndefinedKeyword[3839,3848]
        right: Identifier[3851,3860] name="undefined"
      params[1]: ObjectPattern[3862,3884]
        properties[0]: Property[3864,3869] shorthand kind="init"
          key: Identifier[3864,3865] name="c"
          value: AssignmentPattern[3864,3869]
            left: Identifier[3864,3865] name="c"
            right: Literal[3868,3869] value=1 raw="1"
        properties[1]: Property[3871,3879] kind="init"
          key: Identifier[3871,3872] name="d"
          value: ObjectPattern[3874,3879]
            properties: Property[3876,3877] shorthand kind="init"
              key: Identifier[3876,3877] name="e"
              value: Identifier[3876,3877] name="e"
        typeAnnotation: TSTypeAnnotation[3881,3884]
          typeAnnotation: TSTypeReference[3883,3884]
            typeName: Identifier[3883,3884] name="F"
      body: BlockStatement[3886,3888]
  body[116]: BlockStatement[3891,3944]
    body: FunctionDeclaration[3894,3942]
      id: Identifier[3903,3904] name="f"
      params[0]: Identifier[3905,3913] name="readonly"
      params[1]: Identifier[3915,3922] name="declare"
      params[2]: Identifier[3924,3932] name="abstract"
      params[3]: Identifier[3934,3938] name="type"
      body: BlockStatement[3940,3942]
```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[20,21] {[28,29] }[29,30] {[31,32] function[34,42] name[43,44] ([44,45] name[45,46] )[55,56] {[57,58] }[58,59] }[60,61] {[62,63] function[65,73] name[74,75] ([75,76] name[76,77] =[86,87] string[88,91|89,90]="b" )[91,92] {[93,94] }[94,95] }[96,97] {[98,99] function[101,109] name[110,111] ([111,112] name[112,113] =[114,115] num[116,117] ,[117,118] name[119,120] ,[124,125] ...[126,129] name[129,130] )[135,136] {[137,138] }[138,139] }[140,141] {[142,143] function[145,153] name[154,155] ([155,156] )[163,164] {[165,166] }[166,167] }[168,169] {[170,171] function[173,181] name[182,183] ([183,184] name[193,194] )[197,198] {[199,200] }[200,201] }[202,203] {[204,205] function[207,215] name[216,217] ([217,218] )[222,223] {[224,225] }[225,226] }[227,228] {[229,230] function[232,240] name[241,242] ([242,243] {[243,244] name[245,246] ,[246,247] name[248,249] }[250,251] )[254,255] {[256,257] }[257,258] }[259,260] {[261,262] function[264,272] name[273,274] ([274,275] {[275,276] name[277,278] ,[278,279] name[280,281] }[282,283] =[287,288] {[289,290] }[290,291] )[291,292] {[293,294] }[294,295] }[296,297] {[298,299] function[301,309] name[310,311] ([311,312] [[312,313] name[313,314] ,[314,315] name[316,317] ][317,318] =[322,323] [[324,325] ][325,326] )[326,327] {[328,329] }[329,330] }[331,332] {[333,334] function[336,344] name[345,346] ([346,347] [[347,348] name[348,349] ,[349,350] name[351,352] ][352,353] )[357,358] {[359,360] }[360,361] }[362,363] ;[364,365] {[393,394] function[396,404] name[405,406] ([406,407] ...[407,410] [[410,411] name[411,412] ,[412,413] name[414,415] ][415,416] )[419,420] {[421,422] }[422,423] }[424,425] {[426,427] function[429,437] name[438,439] ([442,443] )[443,444] {[445,446] }[446,447] }[448,449] {[450,451] function[453,461] name[462,463] ([469,470] )[470,471] {[472,473] }[473,474] }[475,476] {[477,478] function[480,488] name[489,490] ([494,495] )[495,496] {[497,498] }[498,499] }[500,501] {[502,503] function[505,513] name[514,515] ([528,529] )[529,530] {[531,532] }[532,533] }[534,535] {[536,537] function[539,547] name[548,549] ([556,557] )[557,558] {[559,560] }[560,561] }[562,563] {[564,565] function[567,575] name[576,577] ([594,595] )[595,596] {[597,598] }[598,599] }[600,601] {[602,603] function[605,613] name[614,615] ([624,625] )[625,626] {[627,628] }[628,629] }[630,631] {[632,633] function[635,643] name[644,645] ([675,676] )[676,677] {[678,679] }[679,680] }[681,682] {[683,684] function[686,694] name[695,696] ([696,697] )[697,698] {[715,716] }[716,717] }[718,719] {[720,721] function[723,731] name[732,733] ([733,734] )[734,735] {[747,748] }[748,749] }[750,751] {[752,753] function[755,763] name[764,765] ([765,766] )[766,767] {[776,777] }[777,778] }[779,780] {[781,782] function[784,792] name[793,794] ([794,795] )[795,796] {[808,809] }[809,810] }[811,812] {[813,814] function[816,824] name[825,826] ([826,827] )[827,828] {[843,844] }[844,845] }[846,847] {[848,849] function[851,859] name[860,861] ([861,862] )[862,863] {[873,874] }[874,875] }[876,877] {[878,879] function[881,889] name[890,891] ([891,892] )[892,893] {[898,899] }[899,900] }[901,902] {[903,904] function[906,914] name[915,916] ([916,917] )[917,918] {[929,930] }[930,931] }[932,933] {[934,935] function[937,945] name[946,947] ([947,948] )[948,949] {[954,955] }[955,956] }[957,958] {[959,960] function[962,970] name[971,972] ([972,973] )[973,974] {[984,985] }[985,986] }[987,988] {[989,990] function[992,1000] name[1001,1002] ([1002,1003] )[1003,1004] {[1013,1014] }[1014,1015] }[1016,1017] {[1018,1019] function[1021,1029] name[1030,1031] ([1031,1032] )[1032,1033] {[1044,1045] }[1045,1046] }[1047,1048] {[1049,1050] function[1052,1060] name[1061,1062] ([1062,1063] )[1063,1064] {[1080,1081] }[1081,1082] }[1083,1084] {[1085,1086] name[1088,1093] function[1094,1102] name[1103,1104] ([1104,1105] )[1105,1106] {[1119,1120] }[1120,1121] }[1122,1123] {[1124,1125] name[1127,1132] function[1133,1141] name[1142,1143] ([1146,1147] name[1147,1148] )[1151,1152] {[1165,1166] name[1167,1172] name[1173,1174] ;[1174,1175] }[1176,1177] }[1178,1179] {[1180,1181] function[1183,1191] *[1191,1192] name[1193,1194] ([1194,1195] )[1195,1196] {[1211,1212] name[1213,1218] num[1219,1220] ;[1220,1221] }[1222,1223] }[1224,1225] {[1226,1227] name[1229,1234] function[1235,1243] *[1243,1244] name[1245,1246] ([1249,1250] )[1250,1251] {[1271,1272] }[1272,1273] }[1274,1275] ;[1276,1277] {[1305,1306] ;[1308,1309] ;[1337,1338] ;[1360,1361] function[1383,1391] name[1392,1393] ([1393,1394] name[1394,1395] )[1395,1396] {[1397,1398] }[1398,1399] }[1400,1401] {[1402,1403] ;[1405,1406] function[1434,1442] name[1443,1444] ([1444,1445] name[1445,1446] )[1451,1452] {[1453,1454] }[1454,1455] }[1456,1457] ;[1458,1459] {[1481,1482] const[1484,1489] name[1490,1491] =[1492,1493] function[1494,1502] ([1503,1504] name[1504,1505] )[1508,1509] {[1513,1514] }[1514,1515] ;[1515,1516] }[1517,1518] {[1519,1520] const[1522,1527] name[1528,1529] =[1530,1531] function[1532,1540] ([1544,1545] name[1545,1546] )[1549,1550] {[1554,1555] return[1556,1562] name[1563,1564] ;[1564,1565] }[1566,1567] ;[1567,1568] }[1569,1570] {[1571,1572] const[1574,1579] name[1580,1581] =[1582,1583] function[1584,1592] name[1593,1594] ([1597,1598] )[1605,1606] {[1607,1608] }[1608,1609] ;[1609,1610] }[1611,1612] {[1613,1614] const[1616,1621] name[1622,1623] =[1624,1625] name[1626,1631] function[1632,1640] *[1640,1641] ([1645,1646] )[1646,1647] {[1651,1652] }[1652,1653] ;[1653,1654] }[1655,1656] {[1657,1658] const[1660,1665] name[1666,1667] =[1668,1669] ([1670,1671] name[1671,1672] )[1675,1676] =>[1677,1679] name[1680,1681] ;[1681,1682] }[1683,1684] {[1685,1686] const[1688,1693] name[1694,1695] =[1696,1697] ([1698,1699] name[1699,1700] )[1703,1704] =>[1708,1710] name[1711,1712] ;[1712,1713] }[1714,1715] {[1716,1717] const[1719,1724] name[1725,1726] =[1727,1728] ([1729,1730] name[1730,1731] )[1735,1736] =>[1737,1739] name[1740,1741] ;[1741,1742] }[1743,1744] {[1745,1746] const[1748,1753] name[1754,1755] =[1756,1757] ([1758,1759] name[1759,1760] )[1761,1762] =>[1763,1765] name[1766,1767] ;[1767,1768] }[1769,1770] {[1771,1772] const[1774,1779] name[1780,1781] =[1782,1783] ([1784,1785] name[1785,1786] =[1787,1788] num[1789,1790] ,[1790,1791] name[1792,1793] )[1797,1798] =>[1799,1801] name[1802,1803] ;[1803,1804] }[1805,1806] {[1807,1808] const[1810,1815] name[1816,1817] =[1818,1819] ([1820,1821] ...[1821,1824] name[1824,1825] )[1830,1831] =>[1832,1834] name[1835,1836] ;[1836,1837] }[1838,1839] {[1840,1841] const[1843,1848] name[1849,1850] =[1851,1852] ([1853,1854] {[1854,1855] name[1856,1857] }[1858,1859] )[1862,1863] =>[1864,1866] name[1867,1868] ;[1868,1869] }[1870,1871] {[1872,1873] const[1875,1880] name[1881,1882] =[1883,1884] ([1885,1886] {[1886,1887] name[1888,1889] }[1890,1891] =[1895,1896] {[1897,1898] }[1898,1899] )[1899,1900] =>[1901,1903] name[1904,1905] ;[1905,1906] }[1907,1908] {[1909,1910] const[1912,1917] name[1918,1919] =[1920,1921] ([1922,1923] [[1923,1924] name[1924,1925] ][1925,1926] )[1929,1930] =>[1931,1933] name[1934,1935] ;[1935,1936] }[1937,1938] {[1939,1940] const[1942,1947] name[1948,1949] =[1950,1951] ([1955,1956] name[1956,1957] )[1960,1961] =>[1962,1964] name[1965,1966] ;[1966,1967] }[1968,1969] {[1970,1971] const[1973,1978] name[1979,1980] =[1981,1982] ([1987,1988] name[1988,1989] )[1992,1993] =>[1994,1996] name[1997,1998] ;[1998,1999] }[2000,2001] {[2002,2003] const[2005,2010] name[2011,2012] =[2013,2014] ([2028,2029] name[2029,2030] )[2033,2034] =>[2038,2040] name[2041,2042] ;[2042,2043] }[2044,2045] {[2046,2047] const[2049,2054] name[2055,2056] =[2057,2058] ([2068,2069] name[2069,2070] )[2073,2074] =>[2075,2077] name[2078,2079] ;[2079,2080] }[2081,2082] {[2083,2084] const[2086,2091] name[2092,2093] =[2094,2095] ([2106,2107] name[2107,2108] )[2111,2112] =>[2116,2118] name[2119,2120] ;[2120,2121] }[2122,2123] {[2124,2125] const[2127,2132] name[2133,2134] =[2135,2136] name[2137,2142] ([2143,2144] name[2144,2145] )[2148,2149] =>[2150,2152] name[2153,2154] ;[2154,2155] }[2156,2157] {[2158,2159] const[2161,2166] name[2167,2168] =[2169,2170] name[2171,2176] ([2177,2178] name[2178,2179] )[2182,2183] =>[2196,2198] name[2199,2200] ;[2200,2201] }[2202,2203] {[2204,2205] const[2207,2212] name[2213,2214] =[2215,2216] name[2217,2222] ([2226,2227] name[2227,2228] )[2231,2232] =>[2233,2235] name[2236,2237] ;[2237,2238] }[2239,2240] {[2241,2242] const[2244,2249] name[2250,2251] =[2252,2253] name[2254,2259] ([2264,2265] name[2265,2266] )[2269,2270] =>[2283,2285] name[2286,2287] ;[2287,2288] }[2289,2290] {[2291,2292] const[2294,2299] name[2300,2301] =[2302,2303] name[2304,2309] name[2310,2311] =>[2312,2314] name[2315,2316] ;[2316,2317] }[2318,2319] {[2320,2321] const[2323,2328] name[2329,2330] =[2331,2332] ([2333,2334] name[2334,2335] )[2335,2336] =>[2345,2347] name[2348,2349] ;[2349,2350] }[2351,2352] {[2353,2354] const[2356,2361] name[2362,2363] =[2364,2365] ([2366,2367] name[2367,2368] )[2368,2369] =>[2381,2383] name[2384,2385] ;[2385,2386] }[2387,2388] {[2389,2390] const[2392,2397] name[2398,2399] =[2400,2401] ([2402,2403] name[2403,2404] )[2404,2405] =>[2422,2424] {[2425,2426] }[2426,2427] ;[2427,2428] }[2429,2430] {[2431,2432] const[2434,2439] name[2440,2441] =[2442,2443] ([2444,2445] )[2445,2446] =>[2453,2455] {[2456,2457] }[2457,2458] ;[2458,2459] }[2460,2461] {[2462,2463] const[2465,2470] name[2471,2472] =[2473,2474] ([2475,2476] )[2476,2477] =>[2488,2490] ([2491,2492] {[2492,2493] name[2494,2495] :[2495,2496] num[2497,2498] }[2499,2500] )[2500,2501] ;[2501,2502] }[2503,2504] {[2505,2506] const[2508,2513] name[2514,2515] =[2516,2517] ([2518,2519] )[2519,2520] =>[2529,2531] name[2532,2533] ;[2533,2534] }[2535,2536] {[2537,2538] const[2540,2545] name[2546,2547] =[2548,2549] ([2550,2551] )[2551,2552] =>[2558,2560] name[2561,2562] ;[2562,2563] }[2564,2565] {[2566,2567] const[2569,2574] name[2575,2576] =[2577,2578] ([2579,2580] )[2580,2581] =>[2582,2584] ([2585,2586] )[2586,2587] =>[2591,2593] name[2594,2595] ;[2595,2596] }[2597,2598] {[2599,2600] const[2602,2607] name[2608,2609] =[2610,2611] ([2612,2613] name[2613,2614] )[2623,2624] =>[2625,2627] name[2628,2629] ;[2629,2630] }[2631,2632] {[2633,2634] const[2636,2641] name[2642,2643] =[2644,2645] ([2646,2647] name[2647,2648] ,[2651,2652] name[2653,2654] =[2655,2656] ([2657,2658] name[2658,2659] )[2662,2663] =>[2664,2666] name[2667,2668] )[2668,2669] =>[2670,2672] name[2673,2674] ;[2674,2675] }[2676,2677] {[2678,2679] const[2681,2686] name[2687,2688] =[2689,2690] ([2691,2692] name[2692,2693] ,[2696,2697] )[2697,2698] =>[2699,2701] name[2702,2703] ;[2703,2704] }[2705,2706] {[2707,2708] const[2710,2715] name[2716,2717] =[2718,2719] ([2720,2721] name[2721,2722] ,[2732,2733] name[2734,2735] )[2740,2741] =>[2742,2744] name[2745,2746] ;[2746,2747] }[2748,2749] name[2750,2751] ?[2752,2753] ([2754,2755] name[2755,2756] )[2756,2757] :[2758,2759] name[2760,2761] =>[2762,2764] name[2765,2766] ;[2766,2767] name[2768,2769] ?[2770,2771] ([2772,2773] name[2773,2774] )[2774,2775] =>[2779,2781] name[2782,2783] :[2784,2785] name[2786,2787] ;[2787,2788] name[2789,2790] ?[2791,2792] ([2793,2794] name[2794,2795] ,[2795,2796] name[2797,2798] )[2798,2799] :[2800,2801] name[2802,2803] ;[2803,2804] name[2805,2806] ?[2807,2808] ([2809,2810] name[2810,2811] )[2811,2812] =>[2813,2815] name[2816,2817] :[2818,2819] name[2820,2821] ;[2821,2822] name[2823,2824] ?[2825,2826] ([2827,2828] name[2828,2829] )[2829,2830] =>[2834,2836] name[2837,2838] :[2839,2840] ([2841,2842] name[2842,2843] )[2843,2844] =>[2848,2850] name[2851,2852] ;[2852,2853] name[2854,2855] ?[2856,2857] name[2858,2863] ([2864,2865] name[2865,2866] )[2866,2867] =>[2880,2882] name[2883,2884] :[2885,2886] name[2887,2888] ;[2888,2889] name[2890,2891] ?[2892,2893] ([2894,2895] name[2895,2896] )[2896,2897] :[2898,2899] ([2900,2901] name[2901,2902] )[2902,2903] =>[2908,2910] name[2911,2912] ;[2912,2913] name[2914,2915] ?[2916,2917] {[2918,2919] name[2920,2921] :[2921,2922] ([2923,2924] name[2924,2925] )[2925,2926] }[2927,2928] :[2929,2930] name[2931,2932] ;[2932,2933] name[2934,2935] ?[2936,2937] ([2938,2939] name[2939,2940] =[2941,2942] ([2943,2944] name[2944,2945] )[2948,2949] =>[2950,2952] name[2953,2954] )[2954,2955] :[2956,2957] name[2958,2959] ;[2959,2960] name[2961,2962] ?[2963,2964] ([2965,2966] name[2966,2967] ,[2967,2968] name[2969,2970] )[2970,2971] =>[2975,2977] name[2978,2979] :[2980,2981] name[2982,2983] ;[2983,2984] name[2985,2986] ?[2987,2988] ([2989,2990] ([2990,2991] name[2991,2992] )[2992,2993] =>[2997,2999] name[3000,3001] )[3001,3002] :[3003,3004] name[3005,3006] ;[3006,3007] name[3008,3009] ?[3010,3011] name[3012,3013] ?[3014,3015] ([3016,3017] name[3017,3018] )[3018,3019] :[3020,3021] ([3022,3023] name[3023,3024] )[3024,3025] :[3026,3027] ([3028,3029] name[3029,3030] )[3030,3031] ;[3031,3032] name[3033,3034] ?[3035,3036] name[3037,3038] ?[3039,3040] ([3041,3042] name[3042,3043] )[3043,3044] :[3045,3046] ([3047,3048] name[3048,3049] )[3049,3050] =>[3054,3056] name[3057,3058] :[3059,3060] name[3061,3062] ;[3062,3063] name[3064,3065] ?[3066,3067] ([3071,3072] name[3072,3073] )[3076,3077] =>[3081,3083] name[3084,3085] :[3086,3087] name[3088,3089] ;[3089,3090] name[3091,3092] ?[3093,3094] name[3095,3096] =>[3097,3099] ([3100,3101] name[3101,3102] )[3102,3103] =>[3107,3109] name[3110,3111] :[3112,3113] name[3114,3115] ;[3115,3116] name[3117,3118] ?[3119,3120] ([3121,3122] name[3122,3123] )[3123,3124] ([3124,3125] name[3125,3126] )[3126,3127] :[3128,3129] name[3130,3131] ;[3131,3132] ([3133,3134] name[3134,3135] )[3138,3139] =>[3140,3142] name[3143,3144] ;[3144,3145] ([3146,3147] ([3147,3148] name[3148,3149] )[3152,3153] =>[3154,3156] name[3157,3158] )[3158,3159] ([3159,3160] name[3160,3161] )[3161,3162] ;[3162,3163] name[3164,3165] ([3165,3166] ([3166,3167] name[3167,3168] )[3171,3172] =>[3173,3175] name[3176,3177] ,[3177,3178] ([3179,3180] name[3180,3181] )[3181,3182] =>[3186,3188] name[3189,3190] )[3190,3191] ;[3191,3192] name[3193,3194] ([3194,3195] name[3195,3196] ,[3196,3197] ([3198,3199] name[3199,3200] )[3204,3205] =>[3206,3208] name[3209,3210] )[3210,3211] ;[3211,3212] new[3213,3216] name[3217,3220] ([3220,3221] ([3221,3222] name[3222,3223] )[3226,3227] =>[3231,3233] name[3234,3235] )[3235,3236] ;[3236,3237] [[3238,3239] ([3239,3240] name[3240,3241] )[3244,3245] =>[3246,3248] name[3249,3250] ,[3250,3251] ([3252,3253] name[3253,3254] )[3254,3255] =>[3259,3261] name[3262,3263] ][3263,3264] ;[3264,3265] ([3266,3267] {[3267,3268] name[3269,3270] :[3270,3271] ([3272,3273] name[3273,3274] )[3277,3278] =>[3279,3281] name[3282,3283] ,[3283,3284] name[3285,3286] :[3286,3287] ([3288,3289] name[3289,3290] )[3290,3291] =>[3295,3297] name[3298,3299] }[3300,3301] )[3301,3302] ;[3302,3303] ([3304,3305] {[3305,3306] name[3307,3308] ([3308,3309] name[3309,3310] )[3313,3314] {[3318,3319] }[3319,3320] ,[3320,3321] name[3322,3327] name[3328,3329] ([3332,3333] name[3333,3334] )[3337,3338] {[3351,3352] }[3352,3353] ,[3353,3354] *[3355,3356] name[3356,3357] ([3357,3358] )[3358,3359] {[3363,3364] }[3364,3365] ,[3365,3366] name[3367,3370] name[3371,3372] ([3372,3373] )[3373,3374] {[3378,3379] return[3380,3386] num[3387,3388] }[3389,3390] ,[3390,3391] name[3392,3395] name[3396,3397] ([3397,3398] name[3398,3399] )[3402,3403] {[3404,3405] }[3405,3406] }[3407,3408] )[3408,3409] ;[3409,3410] ([3411,3412] {[3412,3413] name[3414,3415] ([3418,3419] )[3419,3420] {[3421,3422] }[3422,3423] ,[3423,3424] [[3425,3426] name[3426,3427] ][3427,3428] ([3431,3432] )[3432,3433] {[3434,3435] }[3435,3436] ,[3436,3437] string[3438,3441|3439,3440]="c" ([3444,3445] )[3445,3446] {[3447,3448] }[3448,3449] ,[3449,3450] num[3451,3452] ([3455,3456] )[3456,3457] {[3458,3459] }[3459,3460] }[3461,3462] )[3462,3463] ;[3463,3464] ([3465,3466] {[3466,3467] name[3468,3471] :[3471,3472] num[3473,3474] ,[3474,3475] name[3476,3479] :[3479,3480] num[3481,3482] ,[3482,3483] name[3484,3489] :[3489,3490] num[3491,3492] ,[3492,3493] name[3494,3498] :[3498,3499] num[3500,3501] ,[3501,3502] name[3503,3506] ([3509,3510] )[3510,3511] {[3512,3513] }[3513,3514] ,[3514,3515] name[3516,3519] ([3522,3523] )[3523,3524] {[3525,3526] }[3526,3527] ,[3527,3528] name[3529,3534] ([3537,3538] )[3538,3539] {[3540,3541] }[3541,3542] }[3543,3544] )[3544,3545] ;[3545,3546] ([3547,3548] {[3548,3549] name[3550,3555] *[3556,3557] name[3557,3558] ([3561,3562] )[3562,3563] {[3567,3568] }[3568,3569] }[3570,3571] )[3571,3572] ;[3572,3573] name[3574,3579] ([3580,3581] name[3581,3582] )[3582,3583] ;[3583,3584] name[3585,3590] ([3590,3591] name[3591,3592] ,[3592,3593] name[3594,3595] )[3595,3596] ;[3596,3597] name[3598,3603] ([3606,3607] name[3607,3608] )[3608,3609] ;[3609,3610] name[3611,3616] </>/<=/>=[3617,3618] name[3619,3620] ;[3620,3621] name[3622,3627] ([3634,3635] name[3635,3636] )[3636,3637] ;[3637,3638] name[3639,3644] </>/<=/>=[3645,3646] name[3647,3648] </>/<=/>=[3649,3650] name[3651,3652] ;[3652,3653] {[3654,3655] const[3657,3662] name[3663,3664] =[3665,3666] name[3667,3672] function[3673,3681] ([3682,3683] name[3683,3684] )[3687,3688] {[3689,3690] }[3690,3691] ;[3691,3692] }[3693,3694] for[3695,3698] ([3699,3700] const[3700,3705] name[3706,3707] =[3708,3709] ([3710,3711] name[3711,3712] )[3712,3713] =>[3717,3719] name[3720,3721] ;[3721,3722] ;[3722,3723] )[3723,3724] {[3725,3726] }[3726,3727] ([3728,3729] name[3729,3734] ([3735,3736] name[3736,3737] )[3740,3741] =>[3754,3756] name[3757,3758] )[3758,3759] ([3759,3760] )[3760,3761] ;[3761,3762] ([3763,3764] ([3767,3768] name[3768,3769] )[3772,3773] =>[3774,3776] name[3777,3778] )[3778,3779] ([3779,3780] num[3780,3781] )[3781,3782] ;[3782,3783] {[3784,3785] function[3787,3795] name[3796,3797] ([3797,3798] name[3798,3799] =[3803,3804] name[3805,3806] )[3811,3812] {[3813,3814] }[3814,3815] }[3816,3817] {[3818,3819] function[3821,3829] name[3830,3831] ([3831,3832] name[3832,3833] =[3849,3850] name[3851,3860] ,[3860,3861] {[3862,3863] name[3864,3865] =[3866,3867] num[3868,3869] ,[3869,3870] name[3871,3872] :[3872,3873] {[3874,3875] name[3876,3877] }[3878,3879] }[3880,3881] )[3884,3885] {[3886,3887] }[3887,3888] }[3889,3890] {[3891,3892] function[3894,3902] name[3903,3904] ([3904,3905] name[3905,3913] ,[3913,3914] name[3915,3922] ,[3922,3923] name[3924,3932] ,[3932,3933] name[3934,3938] )[3938,3939] {[3940,3941] }[3941,3942] }[3943,3944] end=3945
```

## parses: tree

```
Program[0,3945] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[28,30]
  body[1]: BlockStatement[31,61]
    body: FunctionDeclaration[34,59]
      id: Identifier[43,44] name="f"
      params: Identifier[45,46] name="a"
      body: BlockStatement[57,59]
  body[2]: BlockStatement[62,97]
    body: FunctionDeclaration[65,95]
      id: Identifier[74,75] name="f"
      params: AssignmentPattern[76,91]
        left: Identifier[76,77] name="a"
        right: Literal[88,91] value="b" raw="\"b\""
      body: BlockStatement[93,95]
  body[3]: BlockStatement[98,141]
    body: FunctionDeclaration[101,139]
      id: Identifier[110,111] name="f"
      params[0]: AssignmentPattern[112,117]
        left: Identifier[112,113] name="a"
        right: Literal[116,117] value=1 raw="1"
      params[1]: Identifier[119,120] name="b"
      params[2]: RestElement[126,130]
        argument: Identifier[129,130] name="d"
      body: BlockStatement[137,139]
  body[4]: BlockStatement[142,169]
    body: FunctionDeclaration[145,167]
      id: Identifier[154,155] name="f"
      body: BlockStatement[165,167]
  body[5]: BlockStatement[170,203]
    body: FunctionDeclaration[173,201]
      id: Identifier[182,183] name="f"
      params: Identifier[193,194] name="b"
      body: BlockStatement[199,201]
  body[6]: BlockStatement[204,228]
    body: FunctionDeclaration[207,226]
      id: Identifier[216,217] name="f"
      body: BlockStatement[224,226]
  body[7]: BlockStatement[229,260]
    body: FunctionDeclaration[232,258]
      id: Identifier[241,242] name="f"
      params: ObjectPattern[243,251]
        properties[0]: Property[245,246] shorthand kind="init"
          key: Identifier[245,246] name="a"
          value: Identifier[245,246] name="a"
        properties[1]: Property[248,249] shorthand kind="init"
          key: Identifier[248,249] name="b"
          value: Identifier[248,249] name="b"
      body: BlockStatement[256,258]
  body[8]: BlockStatement[261,297]
    body: FunctionDeclaration[264,295]
      id: Identifier[273,274] name="f"
      params: AssignmentPattern[275,291]
        left: ObjectPattern[275,283]
          properties[0]: Property[277,278] shorthand kind="init"
            key: Identifier[277,278] name="a"
            value: Identifier[277,278] name="a"
          properties[1]: Property[280,281] shorthand kind="init"
            key: Identifier[280,281] name="b"
            value: Identifier[280,281] name="b"
        right: ObjectExpression[289,291]
      body: BlockStatement[293,295]
  body[9]: BlockStatement[298,332]
    body: FunctionDeclaration[301,330]
      id: Identifier[310,311] name="f"
      params: AssignmentPattern[312,326]
        left: ArrayPattern[312,318]
          elements[0]: Identifier[313,314] name="a"
          elements[1]: Identifier[316,317] name="b"
        right: ArrayExpression[324,326]
      body: BlockStatement[328,330]
  body[10]: BlockStatement[333,363]
    body: FunctionDeclaration[336,361]
      id: Identifier[345,346] name="f"
      params: ArrayPattern[347,353]
        elements[0]: Identifier[348,349] name="a"
        elements[1]: Identifier[351,352] name="b"
      body: BlockStatement[359,361]
  body[11]: BlockStatement[393,425]
    body: FunctionDeclaration[396,423]
      id: Identifier[405,406] name="f"
      params: RestElement[407,416]
        argument: ArrayPattern[410,416]
          elements[0]: Identifier[411,412] name="a"
          elements[1]: Identifier[414,415] name="b"
      body: BlockStatement[421,423]
  body[12]: BlockStatement[426,449]
    body: FunctionDeclaration[429,447]
      id: Identifier[438,439] name="f"
      body: BlockStatement[445,447]
  body[13]: BlockStatement[450,476]
    body: FunctionDeclaration[453,474]
      id: Identifier[462,463] name="f"
      body: BlockStatement[472,474]
  body[14]: BlockStatement[477,501]
    body: FunctionDeclaration[480,499]
      id: Identifier[489,490] name="f"
      body: BlockStatement[497,499]
  body[15]: BlockStatement[502,535]
    body: FunctionDeclaration[505,533]
      id: Identifier[514,515] name="f"
      body: BlockStatement[531,533]
  body[16]: BlockStatement[536,563]
    body: FunctionDeclaration[539,561]
      id: Identifier[548,549] name="f"
      body: BlockStatement[559,561]
  body[17]: BlockStatement[564,601]
    body: FunctionDeclaration[567,599]
      id: Identifier[576,577] name="f"
      body: BlockStatement[597,599]
  body[18]: BlockStatement[602,631]
    body: FunctionDeclaration[605,629]
      id: Identifier[614,615] name="f"
      body: BlockStatement[627,629]
  body[19]: BlockStatement[632,682]
    body: FunctionDeclaration[635,680]
      id: Identifier[644,645] name="f"
      body: BlockStatement[678,680]
  body[20]: BlockStatement[683,719]
    body: FunctionDeclaration[686,717]
      id: Identifier[695,696] name="f"
      body: BlockStatement[715,717]
  body[21]: BlockStatement[720,751]
    body: FunctionDeclaration[723,749]
      id: Identifier[732,733] name="f"
      body: BlockStatement[747,749]
  body[22]: BlockStatement[752,780]
    body: FunctionDeclaration[755,778]
      id: Identifier[764,765] name="f"
      body: BlockStatement[776,778]
  body[23]: BlockStatement[781,812]
    body: FunctionDeclaration[784,810]
      id: Identifier[793,794] name="f"
      body: BlockStatement[808,810]
  body[24]: BlockStatement[813,847]
    body: FunctionDeclaration[816,845]
      id: Identifier[825,826] name="f"
      body: BlockStatement[843,845]
  body[25]: BlockStatement[848,877]
    body: FunctionDeclaration[851,875]
      id: Identifier[860,861] name="f"
      body: BlockStatement[873,875]
  body[26]: BlockStatement[878,902]
    body: FunctionDeclaration[881,900]
      id: Identifier[890,891] name="f"
      body: BlockStatement[898,900]
  body[27]: BlockStatement[903,933]
    body: FunctionDeclaration[906,931]
      id: Identifier[915,916] name="f"
      body: BlockStatement[929,931]
  body[28]: BlockStatement[934,958]
    body: FunctionDeclaration[937,956]
      id: Identifier[946,947] name="f"
      body: BlockStatement[954,956]
  body[29]: BlockStatement[959,988]
    body: FunctionDeclaration[962,986]
      id: Identifier[971,972] name="f"
      body: BlockStatement[984,986]
  body[30]: BlockStatement[989,1017]
    body: FunctionDeclaration[992,1015]
      id: Identifier[1001,1002] name="f"
      body: BlockStatement[1013,1015]
  body[31]: BlockStatement[1018,1048]
    body: FunctionDeclaration[1021,1046]
      id: Identifier[1030,1031] name="f"
      body: BlockStatement[1044,1046]
  body[32]: BlockStatement[1049,1084]
    body: FunctionDeclaration[1052,1082]
      id: Identifier[1061,1062] name="f"
      body: BlockStatement[1080,1082]
  body[33]: BlockStatement[1085,1123]
    body: FunctionDeclaration[1088,1121] async
      id: Identifier[1103,1104] name="f"
      body: BlockStatement[1119,1121]
  body[34]: BlockStatement[1124,1179]
    body: FunctionDeclaration[1127,1177] async
      id: Identifier[1142,1143] name="f"
      params: Identifier[1147,1148] name="a"
      body: BlockStatement[1165,1177]
        body: ExpressionStatement[1167,1175]
          expression: AwaitExpression[1167,1174]
            argument: Identifier[1173,1174] name="a"
  body[35]: BlockStatement[1180,1225]
    body: FunctionDeclaration[1183,1223] generator
      id: Identifier[1193,1194] name="f"
      body: BlockStatement[1211,1223]
        body: ExpressionStatement[1213,1221]
          expression: YieldExpression[1213,1220]
            argument: Literal[1219,1220] value=1 raw="1"
  body[36]: BlockStatement[1226,1275]
    body: FunctionDeclaration[1229,1273] generator async
      id: Identifier[1245,1246] name="f"
      body: BlockStatement[1271,1273]
  body[37]: BlockStatement[1305,1401]
    body: FunctionDeclaration[1383,1399]
      id: Identifier[1392,1393] name="f"
      params: Identifier[1394,1395] name="a"
      body: BlockStatement[1397,1399]
  body[38]: BlockStatement[1402,1457]
    body: FunctionDeclaration[1434,1455]
      id: Identifier[1443,1444] name="f"
      params: Identifier[1445,1446] name="a"
      body: BlockStatement[1453,1455]
  body[39]: BlockStatement[1481,1518]
    body: VariableDeclaration[1484,1516] kind="const"
      declarations: VariableDeclarator[1490,1515]
        id: Identifier[1490,1491] name="f"
        init: FunctionExpression[1494,1515]
          params: Identifier[1504,1505] name="a"
          body: BlockStatement[1513,1515]
  body[40]: BlockStatement[1519,1570]
    body: VariableDeclaration[1522,1568] kind="const"
      declarations: VariableDeclarator[1528,1567]
        id: Identifier[1528,1529] name="f"
        init: FunctionExpression[1532,1567]
          params: Identifier[1545,1546] name="a"
          body: BlockStatement[1554,1567]
            body: ReturnStatement[1556,1565]
              argument: Identifier[1563,1564] name="a"
  body[41]: BlockStatement[1571,1612]
    body: VariableDeclaration[1574,1610] kind="const"
      declarations: VariableDeclarator[1580,1609]
        id: Identifier[1580,1581] name="f"
        init: FunctionExpression[1584,1609]
          id: Identifier[1593,1594] name="g"
          body: BlockStatement[1607,1609]
  body[42]: BlockStatement[1613,1656]
    body: VariableDeclaration[1616,1654] kind="const"
      declarations: VariableDeclarator[1622,1653]
        id: Identifier[1622,1623] name="f"
        init: FunctionExpression[1626,1653] generator async
          body: BlockStatement[1651,1653]
  body[43]: BlockStatement[1657,1684]
    body: VariableDeclaration[1660,1682] kind="const"
      declarations: VariableDeclarator[1666,1681]
        id: Identifier[1666,1667] name="f"
        init: ArrowFunctionExpression[1670,1681] expression
          params: Identifier[1671,1672] name="a"
          body: Identifier[1680,1681] name="c"
  body[44]: BlockStatement[1685,1715]
    body: VariableDeclaration[1688,1713] kind="const"
      declarations: VariableDeclarator[1694,1712]
        id: Identifier[1694,1695] name="f"
        init: ArrowFunctionExpression[1698,1712] expression
          params: Identifier[1699,1700] name="a"
          body: Identifier[1711,1712] name="d"
  body[45]: BlockStatement[1716,1744]
    body: VariableDeclaration[1719,1742] kind="const"
      declarations: VariableDeclarator[1725,1741]
        id: Identifier[1725,1726] name="f"
        init: ArrowFunctionExpression[1729,1741] expression
          params: Identifier[1730,1731] name="a"
          body: Identifier[1740,1741] name="c"
  body[46]: BlockStatement[1745,1770]
    body: VariableDeclaration[1748,1768] kind="const"
      declarations: VariableDeclarator[1754,1767]
        id: Identifier[1754,1755] name="f"
        init: ArrowFunctionExpression[1758,1767] expression
          params: Identifier[1759,1760] name="a"
          body: Identifier[1766,1767] name="c"
  body[47]: BlockStatement[1771,1806]
    body: VariableDeclaration[1774,1804] kind="const"
      declarations: VariableDeclarator[1780,1803]
        id: Identifier[1780,1781] name="f"
        init: ArrowFunctionExpression[1784,1803] expression
          params[0]: AssignmentPattern[1785,1790]
            left: Identifier[1785,1786] name="a"
            right: Literal[1789,1790] value=1 raw="1"
          params[1]: Identifier[1792,1793] name="b"
          body: Identifier[1802,1803] name="d"
  body[48]: BlockStatement[1807,1839]
    body: VariableDeclaration[1810,1837] kind="const"
      declarations: VariableDeclarator[1816,1836]
        id: Identifier[1816,1817] name="f"
        init: ArrowFunctionExpression[1820,1836] expression
          params: RestElement[1821,1825]
            argument: Identifier[1824,1825] name="a"
          body: Identifier[1835,1836] name="c"
  body[49]: BlockStatement[1840,1871]
    body: VariableDeclaration[1843,1869] kind="const"
      declarations: VariableDeclarator[1849,1868]
        id: Identifier[1849,1850] name="f"
        init: ArrowFunctionExpression[1853,1868] expression
          params: ObjectPattern[1854,1859]
            properties: Property[1856,1857] shorthand kind="init"
              key: Identifier[1856,1857] name="a"
              value: Identifier[1856,1857] name="a"
          body: Identifier[1867,1868] name="c"
  body[50]: BlockStatement[1872,1908]
    body: VariableDeclaration[1875,1906] kind="const"
      declarations: VariableDeclarator[1881,1905]
        id: Identifier[1881,1882] name="f"
        init: ArrowFunctionExpression[1885,1905] expression
          params: AssignmentPattern[1886,1899]
            left: ObjectPattern[1886,1891]
              properties: Property[1888,1889] shorthand kind="init"
                key: Identifier[1888,1889] name="a"
                value: Identifier[1888,1889] name="a"
            right: ObjectExpression[1897,1899]
          body: Identifier[1904,1905] name="c"
  body[51]: BlockStatement[1909,1938]
    body: VariableDeclaration[1912,1936] kind="const"
      declarations: VariableDeclarator[1918,1935]
        id: Identifier[1918,1919] name="f"
        init: ArrowFunctionExpression[1922,1935] expression
          params: ArrayPattern[1923,1926]
            elements: Identifier[1924,1925] name="a"
          body: Identifier[1934,1935] name="c"
  body[52]: BlockStatement[1939,1969]
    body: VariableDeclaration[1942,1967] kind="const"
      declarations: VariableDeclarator[1948,1966]
        id: Identifier[1948,1949] name="f"
        init: ArrowFunctionExpression[1955,1966] expression
          params: Identifier[1956,1957] name="a"
          body: Identifier[1965,1966] name="a"
  body[53]: BlockStatement[1970,2001]
    body: VariableDeclaration[1973,1999] kind="const"
      declarations: VariableDeclarator[1979,1998]
        id: Identifier[1979,1980] name="f"
        init: ArrowFunctionExpression[1987,1998] expression
          params: Identifier[1988,1989] name="a"
          body: Identifier[1997,1998] name="a"
  body[54]: BlockStatement[2002,2045]
    body: VariableDeclaration[2005,2043] kind="const"
      declarations: VariableDeclarator[2011,2042]
        id: Identifier[2011,2012] name="f"
        init: ArrowFunctionExpression[2028,2042] expression
          params: Identifier[2029,2030] name="a"
          body: Identifier[2041,2042] name="a"
  body[55]: BlockStatement[2046,2082]
    body: VariableDeclaration[2049,2080] kind="const"
      declarations: VariableDeclarator[2055,2079]
        id: Identifier[2055,2056] name="f"
        init: ArrowFunctionExpression[2068,2079] expression
          params: Identifier[2069,2070] name="a"
          body: Identifier[2078,2079] name="a"
  body[56]: BlockStatement[2083,2123]
    body: VariableDeclaration[2086,2121] kind="const"
      declarations: VariableDeclarator[2092,2120]
        id: Identifier[2092,2093] name="f"
        init: ArrowFunctionExpression[2106,2120] expression
          params: Identifier[2107,2108] name="a"
          body: Identifier[2119,2120] name="a"
  body[57]: BlockStatement[2124,2157]
    body: VariableDeclaration[2127,2155] kind="const"
      declarations: VariableDeclarator[2133,2154]
        id: Identifier[2133,2134] name="f"
        init: ArrowFunctionExpression[2137,2154] expression async
          params: Identifier[2144,2145] name="a"
          body: Identifier[2153,2154] name="c"
  body[58]: BlockStatement[2158,2203]
    body: VariableDeclaration[2161,2201] kind="const"
      declarations: VariableDeclarator[2167,2200]
        id: Identifier[2167,2168] name="f"
        init: ArrowFunctionExpression[2171,2200] expression async
          params: Identifier[2178,2179] name="a"
          body: Identifier[2199,2200] name="d"
  body[59]: BlockStatement[2204,2240]
    body: VariableDeclaration[2207,2238] kind="const"
      declarations: VariableDeclarator[2213,2237]
        id: Identifier[2213,2214] name="f"
        init: ArrowFunctionExpression[2217,2237] expression async
          params: Identifier[2227,2228] name="a"
          body: Identifier[2236,2237] name="a"
  body[60]: BlockStatement[2241,2290]
    body: VariableDeclaration[2244,2288] kind="const"
      declarations: VariableDeclarator[2250,2287]
        id: Identifier[2250,2251] name="f"
        init: ArrowFunctionExpression[2254,2287] expression async
          params: Identifier[2265,2266] name="a"
          body: Identifier[2286,2287] name="a"
  body[61]: BlockStatement[2291,2319]
    body: VariableDeclaration[2294,2317] kind="const"
      declarations: VariableDeclarator[2300,2316]
        id: Identifier[2300,2301] name="f"
        init: ArrowFunctionExpression[2304,2316] expression async
          params: Identifier[2310,2311] name="a"
          body: Identifier[2315,2316] name="a"
  body[62]: BlockStatement[2320,2352]
    body: VariableDeclaration[2323,2350] kind="const"
      declarations: VariableDeclarator[2329,2349]
        id: Identifier[2329,2330] name="f"
        init: ArrowFunctionExpression[2333,2349] expression
          params: Identifier[2334,2335] name="a"
          body: Identifier[2348,2349] name="c"
  body[63]: BlockStatement[2353,2388]
    body: VariableDeclaration[2356,2386] kind="const"
      declarations: VariableDeclarator[2362,2385]
        id: Identifier[2362,2363] name="f"
        init: ArrowFunctionExpression[2366,2385] expression
          params: Identifier[2367,2368] name="a"
          body: Identifier[2384,2385] name="c"
  body[64]: BlockStatement[2389,2430]
    body: VariableDeclaration[2392,2428] kind="const"
      declarations: VariableDeclarator[2398,2427]
        id: Identifier[2398,2399] name="f"
        init: ArrowFunctionExpression[2402,2427]
          params: Identifier[2403,2404] name="a"
          body: BlockStatement[2425,2427]
  body[65]: BlockStatement[2431,2461]
    body: VariableDeclaration[2434,2459] kind="const"
      declarations: VariableDeclarator[2440,2458]
        id: Identifier[2440,2441] name="f"
        init: ArrowFunctionExpression[2444,2458]
          body: BlockStatement[2456,2458]
  body[66]: BlockStatement[2462,2504]
    body: VariableDeclaration[2465,2502] kind="const"
      declarations: VariableDeclarator[2471,2501]
        id: Identifier[2471,2472] name="f"
        init: ArrowFunctionExpression[2475,2501] expression
          body: ObjectExpression[2492,2500]
            properties: Property[2494,2498] kind="init"
              key: Identifier[2494,2495] name="a"
              value: Literal[2497,2498] value=1 raw="1"
  body[67]: BlockStatement[2505,2536]
    body: VariableDeclaration[2508,2534] kind="const"
      declarations: VariableDeclarator[2514,2533]
        id: Identifier[2514,2515] name="f"
        init: ArrowFunctionExpression[2518,2533] expression
          body: Identifier[2532,2533] name="c"
  body[68]: BlockStatement[2537,2565]
    body: VariableDeclaration[2540,2563] kind="const"
      declarations: VariableDeclarator[2546,2562]
        id: Identifier[2546,2547] name="f"
        init: ArrowFunctionExpression[2550,2562] expression
          body: Identifier[2561,2562] name="c"
  body[69]: BlockStatement[2566,2598]
    body: VariableDeclaration[2569,2596] kind="const"
      declarations: VariableDeclarator[2575,2595]
        id: Identifier[2575,2576] name="f"
        init: ArrowFunctionExpression[2579,2595] expression
          body: ArrowFunctionExpression[2585,2595] expression
            body: Identifier[2594,2595] name="b"
  body[70]: BlockStatement[2599,2632]
    body: VariableDeclaration[2602,2630] kind="const"
      declarations: VariableDeclarator[2608,2629]
        id: Identifier[2608,2609] name="f"
        init: ArrowFunctionExpression[2612,2629] expression
          params: Identifier[2613,2614] name="a"
          body: Identifier[2628,2629] name="c"
  body[71]: BlockStatement[2633,2677]
    body: VariableDeclaration[2636,2675] kind="const"
      declarations: VariableDeclarator[2642,2674]
        id: Identifier[2642,2643] name="f"
        init: ArrowFunctionExpression[2646,2674] expression
          params[0]: Identifier[2647,2648] name="a"
          params[1]: AssignmentPattern[2653,2668]
            left: Identifier[2653,2654] name="c"
            right: ArrowFunctionExpression[2657,2668] expression
              params: Identifier[2658,2659] name="d"
              body: Identifier[2667,2668] name="f"
          body: Identifier[2673,2674] name="g"
  body[72]: BlockStatement[2678,2706]
    body: VariableDeclaration[2681,2704] kind="const"
      declarations: VariableDeclarator[2687,2703]
        id: Identifier[2687,2688] name="f"
        init: ArrowFunctionExpression[2691,2703] expression
          params: Identifier[2692,2693] name="a"
          body: Identifier[2702,2703] name="c"
  body[73]: BlockStatement[2707,2749]
    body: VariableDeclaration[2710,2747] kind="const"
      declarations: VariableDeclarator[2716,2746]
        id: Identifier[2716,2717] name="f"
        init: ArrowFunctionExpression[2720,2746] expression
          params[0]: Identifier[2721,2722] name="a"
          params[1]: Identifier[2734,2735] name="d"
          body: Identifier[2745,2746] name="f"
  body[74]: ExpressionStatement[2750,2767]
    expression: ConditionalExpression[2750,2766]
      test: Identifier[2750,2751] name="a"
      consequent: Identifier[2755,2756] name="b"
      alternate: ArrowFunctionExpression[2760,2766] expression
        params: Identifier[2760,2761] name="c"
        body: Identifier[2765,2766] name="d"
  body[75]: ExpressionStatement[2768,2788]
    expression: ConditionalExpression[2768,2787]
      test: Identifier[2768,2769] name="a"
      consequent: ArrowFunctionExpression[2772,2783] expression
        params: Identifier[2773,2774] name="b"
        body: Identifier[2782,2783] name="d"
      alternate: Identifier[2786,2787] name="e"
  body[76]: ExpressionStatement[2789,2804]
    expression: ConditionalExpression[2789,2803]
      test: Identifier[2789,2790] name="a"
      consequent: SequenceExpression[2794,2798]
        expressions[0]: Identifier[2794,2795] name="b"
        expressions[1]: Identifier[2797,2798] name="c"
      alternate: Identifier[2802,2803] name="d"
  body[77]: ExpressionStatement[2805,2822]
    expression: ConditionalExpression[2805,2821]
      test: Identifier[2805,2806] name="a"
      consequent: ArrowFunctionExpression[2809,2817] expression
        params: Identifier[2810,2811] name="b"
        body: Identifier[2816,2817] name="c"
      alternate: Identifier[2820,2821] name="d"
  body[78]: ExpressionStatement[2823,2853]
    expression: ConditionalExpression[2823,2852]
      test: Identifier[2823,2824] name="a"
      consequent: ArrowFunctionExpression[2827,2838] expression
        params: Identifier[2828,2829] name="b"
        body: Identifier[2837,2838] name="d"
      alternate: ArrowFunctionExpression[2841,2852] expression
        params: Identifier[2842,2843] name="e"
        body: Identifier[2851,2852] name="g"
  body[79]: ExpressionStatement[2854,2889]
    expression: ConditionalExpression[2854,2888]
      test: Identifier[2854,2855] name="a"
      consequent: ArrowFunctionExpression[2858,2884] expression async
        params: Identifier[2865,2866] name="b"
        body: Identifier[2883,2884] name="d"
      alternate: Identifier[2887,2888] name="e"
  body[80]: ExpressionStatement[2890,2913]
    expression: ConditionalExpression[2890,2912]
      test: Identifier[2890,2891] name="a"
      consequent: Identifier[2895,2896] name="b"
      alternate: ArrowFunctionExpression[2900,2912] expression
        params: Identifier[2901,2902] name="c"
        body: Identifier[2911,2912] name="e"
  body[81]: ExpressionStatement[2914,2933]
    expression: ConditionalExpression[2914,2932]
      test: Identifier[2914,2915] name="a"
      consequent: ObjectExpression[2918,2928]
        properties: Property[2920,2926] kind="init"
          key: Identifier[2920,2921] name="b"
          value: Identifier[2924,2925] name="c"
      alternate: Identifier[2931,2932] name="d"
  body[82]: ExpressionStatement[2934,2960]
    expression: ConditionalExpression[2934,2959]
      test: Identifier[2934,2935] name="a"
      consequent: AssignmentExpression[2939,2954] operator="="
        left: Identifier[2939,2940] name="b"
        right: ArrowFunctionExpression[2943,2954] expression
          params: Identifier[2944,2945] name="c"
          body: Identifier[2953,2954] name="e"
      alternate: Identifier[2958,2959] name="f"
  body[83]: ExpressionStatement[2961,2984]
    expression: ConditionalExpression[2961,2983]
      test: Identifier[2961,2962] name="a"
      consequent: ArrowFunctionExpression[2965,2979] expression
        params[0]: Identifier[2966,2967] name="b"
        params[1]: Identifier[2969,2970] name="c"
        body: Identifier[2978,2979] name="e"
      alternate: Identifier[2982,2983] name="f"
  body[84]: ExpressionStatement[2985,3007]
    expression: ConditionalExpression[2985,3006]
      test: Identifier[2985,2986] name="a"
      consequent: ArrowFunctionExpression[2990,3001] expression
        params: Identifier[2991,2992] name="b"
        body: Identifier[3000,3001] name="d"
      alternate: Identifier[3005,3006] name="e"
  body[85]: ExpressionStatement[3008,3032]
    expression: ConditionalExpression[3008,3031]
      test: Identifier[3008,3009] name="a"
      consequent: ConditionalExpression[3012,3025]
        test: Identifier[3012,3013] name="b"
        consequent: Identifier[3017,3018] name="c"
        alternate: Identifier[3023,3024] name="d"
      alternate: Identifier[3029,3030] name="e"
  body[86]: ExpressionStatement[3033,3063]
    expression: ConditionalExpression[3033,3062]
      test: Identifier[3033,3034] name="a"
      consequent: ConditionalExpression[3037,3058]
        test: Identifier[3037,3038] name="b"
        consequent: Identifier[3042,3043] name="c"
        alternate: ArrowFunctionExpression[3047,3058] expression
          params: Identifier[3048,3049] name="d"
          body: Identifier[3057,3058] name="f"
      alternate: Identifier[3061,3062] name="g"
  body[87]: ExpressionStatement[3064,3090]
    expression: ConditionalExpression[3064,3089]
      test: Identifier[3064,3065] name="a"
      consequent: ArrowFunctionExpression[3071,3085] expression
        params: Identifier[3072,3073] name="b"
        body: Identifier[3084,3085] name="d"
      alternate: Identifier[3088,3089] name="e"
  body[88]: ExpressionStatement[3091,3116]
    expression: ConditionalExpression[3091,3115]
      test: Identifier[3091,3092] name="a"
      consequent: ArrowFunctionExpression[3095,3111] expression
        params: Identifier[3095,3096] name="x"
        body: ArrowFunctionExpression[3100,3111] expression
          params: Identifier[3101,3102] name="y"
          body: Identifier[3110,3111] name="w"
      alternate: Identifier[3114,3115] name="v"
  body[89]: ExpressionStatement[3117,3132]
    expression: ConditionalExpression[3117,3131]
      test: Identifier[3117,3118] name="a"
      consequent: CallExpression[3121,3127]
        callee: Identifier[3122,3123] name="b"
        arguments: Identifier[3125,3126] name="c"
      alternate: Identifier[3130,3131] name="d"
  body[90]: ExpressionStatement[3133,3145]
    expression: ArrowFunctionExpression[3133,3144] expression
      params: Identifier[3134,3135] name="a"
      body: Identifier[3143,3144] name="c"
  body[91]: ExpressionStatement[3146,3163]
    expression: CallExpression[3146,3162]
      callee: ArrowFunctionExpression[3147,3158] expression
        params: Identifier[3148,3149] name="a"
        body: Identifier[3157,3158] name="c"
      arguments: Identifier[3160,3161] name="d"
  body[92]: ExpressionStatement[3164,3192]
    expression: CallExpression[3164,3191]
      callee: Identifier[3164,3165] name="f"
      arguments[0]: ArrowFunctionExpression[3166,3177] expression
        params: Identifier[3167,3168] name="a"
        body: Identifier[3176,3177] name="c"
      arguments[1]: ArrowFunctionExpression[3179,3190] expression
        params: Identifier[3180,3181] name="d"
        body: Identifier[3189,3190] name="f"
  body[93]: ExpressionStatement[3193,3212]
    expression: CallExpression[3193,3211]
      callee: Identifier[3193,3194] name="f"
      arguments[0]: Identifier[3195,3196] name="a"
      arguments[1]: ArrowFunctionExpression[3198,3210] expression
        params: Identifier[3199,3200] name="b"
        body: Identifier[3209,3210] name="d"
  body[94]: ExpressionStatement[3213,3237]
    expression: NewExpression[3213,3236]
      callee: Identifier[3217,3220] name="Foo"
      arguments: ArrowFunctionExpression[3221,3235] expression
        params: Identifier[3222,3223] name="a"
        body: Identifier[3234,3235] name="d"
  body[95]: ExpressionStatement[3238,3265]
    expression: ArrayExpression[3238,3264]
      elements[0]: ArrowFunctionExpression[3239,3250] expression
        params: Identifier[3240,3241] name="a"
        body: Identifier[3249,3250] name="c"
      elements[1]: ArrowFunctionExpression[3252,3263] expression
        params: Identifier[3253,3254] name="d"
        body: Identifier[3262,3263] name="f"
  body[96]: ExpressionStatement[3266,3303]
    expression: ObjectExpression[3267,3301]
      properties[0]: Property[3269,3283] kind="init"
        key: Identifier[3269,3270] name="a"
        value: ArrowFunctionExpression[3272,3283] expression
          params: Identifier[3273,3274] name="b"
          body: Identifier[3282,3283] name="d"
      properties[1]: Property[3285,3299] kind="init"
        key: Identifier[3285,3286] name="e"
        value: ArrowFunctionExpression[3288,3299] expression
          params: Identifier[3289,3290] name="f"
          body: Identifier[3298,3299] name="h"
  body[97]: ExpressionStatement[3304,3410]
    expression: ObjectExpression[3305,3408]
      properties[0]: Property[3307,3320] method kind="init"
        key: Identifier[3307,3308] name="a"
        value: FunctionExpression[3308,3320]
          params: Identifier[3309,3310] name="b"
          body: BlockStatement[3318,3320]
      properties[1]: Property[3322,3353] method kind="init"
        key: Identifier[3328,3329] name="e"
        value: FunctionExpression[3332,3353] async
          params: Identifier[3333,3334] name="f"
          body: BlockStatement[3351,3353]
      properties[2]: Property[3355,3365] method kind="init"
        key: Identifier[3356,3357] name="g"
        value: FunctionExpression[3357,3365] generator
          body: BlockStatement[3363,3365]
      properties[3]: Property[3367,3390] kind="get"
        key: Identifier[3371,3372] name="i"
        value: FunctionExpression[3372,3390]
          body: BlockStatement[3378,3390]
            body: ReturnStatement[3380,3388]
              argument: Literal[3387,3388] value=1 raw="1"
      properties[4]: Property[3392,3406] kind="set"
        key: Identifier[3396,3397] name="i"
        value: FunctionExpression[3397,3406]
          params: Identifier[3398,3399] name="k"
          body: BlockStatement[3404,3406]
  body[98]: ExpressionStatement[3411,3464]
    expression: ObjectExpression[3412,3462]
      properties[0]: Property[3414,3423] method kind="init"
        key: Identifier[3414,3415] name="a"
        value: FunctionExpression[3418,3423]
          body: BlockStatement[3421,3423]
      properties[1]: Property[3425,3436] computed method kind="init"
        key: Identifier[3426,3427] name="b"
        value: FunctionExpression[3431,3436]
          body: BlockStatement[3434,3436]
      properties[2]: Property[3438,3449] method kind="init"
        key: Literal[3438,3441] value="c" raw="\"c\""
        value: FunctionExpression[3444,3449]
          body: BlockStatement[3447,3449]
      properties[3]: Property[3451,3460] method kind="init"
        key: Literal[3451,3452] value=1 raw="1"
        value: FunctionExpression[3455,3460]
          body: BlockStatement[3458,3460]
  body[99]: ExpressionStatement[3465,3546]
    expression: ObjectExpression[3466,3544]
      properties[0]: Property[3468,3474] kind="init"
        key: Identifier[3468,3471] name="get"
        value: Literal[3473,3474] value=1 raw="1"
      properties[1]: Property[3476,3482] kind="init"
        key: Identifier[3476,3479] name="set"
        value: Literal[3481,3482] value=2 raw="2"
      properties[2]: Property[3484,3492] kind="init"
        key: Identifier[3484,3489] name="async"
        value: Literal[3491,3492] value=3 raw="3"
      properties[3]: Property[3494,3501] kind="init"
        key: Identifier[3494,3498] name="type"
        value: Literal[3500,3501] value=4 raw="4"
      properties[4]: Property[3503,3514] method kind="init"
        key: Identifier[3503,3506] name="get"
        value: FunctionExpression[3509,3514]
          body: BlockStatement[3512,3514]
      properties[5]: Property[3516,3527] method kind="init"
        key: Identifier[3516,3519] name="set"
        value: FunctionExpression[3522,3527]
          body: BlockStatement[3525,3527]
      properties[6]: Property[3529,3542] method kind="init"
        key: Identifier[3529,3534] name="async"
        value: FunctionExpression[3537,3542]
          body: BlockStatement[3540,3542]
  body[100]: ExpressionStatement[3547,3573]
    expression: ObjectExpression[3548,3571]
      properties: Property[3550,3569] method kind="init"
        key: Identifier[3557,3558] name="a"
        value: FunctionExpression[3561,3569] generator async
          body: BlockStatement[3567,3569]
  body[101]: ExpressionStatement[3574,3584]
    expression: CallExpression[3574,3583]
      callee: Identifier[3574,3579] name="async"
      arguments: Identifier[3581,3582] name="a"
  body[102]: ExpressionStatement[3585,3597]
    expression: CallExpression[3585,3596]
      callee: Identifier[3585,3590] name="async"
      arguments[0]: Identifier[3591,3592] name="a"
      arguments[1]: Identifier[3594,3595] name="b"
  body[103]: ExpressionStatement[3598,3610]
    expression: CallExpression[3598,3609]
      callee: Identifier[3598,3603] name="async"
      arguments: Identifier[3607,3608] name="a"
  body[104]: ExpressionStatement[3611,3621]
    expression: BinaryExpression[3611,3620] operator="<"
      left: Identifier[3611,3616] name="async"
      right: Identifier[3619,3620] name="b"
  body[105]: ExpressionStatement[3622,3638]
    expression: CallExpression[3622,3637]
      callee: Identifier[3622,3627] name="async"
      arguments: Identifier[3635,3636] name="c"
  body[106]: ExpressionStatement[3639,3653]
    expression: BinaryExpression[3639,3652] operator=">"
      left: BinaryExpression[3639,3648] operator="<"
        left: Identifier[3639,3644] name="async"
        right: Identifier[3647,3648] name="b"
      right: Identifier[3651,3652] name="c"
  body[107]: BlockStatement[3654,3694]
    body: VariableDeclaration[3657,3692] kind="const"
      declarations: VariableDeclarator[3663,3691]
        id: Identifier[3663,3664] name="f"
        init: FunctionExpression[3667,3691] async
          params: Identifier[3683,3684] name="a"
          body: BlockStatement[3689,3691]
  body[108]: ForStatement[3695,3727]
    init: VariableDeclaration[3700,3721] kind="const"
      declarations: VariableDeclarator[3706,3721]
        id: Identifier[3706,3707] name="a"
        init: ArrowFunctionExpression[3710,3721] expression
          params: Identifier[3711,3712] name="b"
          body: Identifier[3720,3721] name="d"
    body: BlockStatement[3725,3727]
  body[109]: ExpressionStatement[3728,3762]
    expression: CallExpression[3728,3761]
      callee: ArrowFunctionExpression[3729,3758] expression async
        params: Identifier[3736,3737] name="a"
        body: Identifier[3757,3758] name="d"
  body[110]: ExpressionStatement[3763,3783]
    expression: CallExpression[3763,3782]
      callee: ArrowFunctionExpression[3767,3778] expression
        params: Identifier[3768,3769] name="a"
        body: Identifier[3777,3778] name="a"
      arguments: Literal[3780,3781] value=1 raw="1"
  body[111]: BlockStatement[3784,3817]
    body: FunctionDeclaration[3787,3815]
      id: Identifier[3796,3797] name="f"
      params: AssignmentPattern[3798,3806]
        left: Identifier[3798,3799] name="a"
        right: Identifier[3805,3806] name="c"
      body: BlockStatement[3813,3815]
  body[112]: BlockStatement[3818,3890]
    body: FunctionDeclaration[3821,3888]
      id: Identifier[3830,3831] name="f"
      params[0]: AssignmentPattern[3832,3860]
        left: Identifier[3832,3833] name="a"
        right: Identifier[3851,3860] name="undefined"
      params[1]: ObjectPattern[3862,3881]
        properties[0]: Property[3864,3869] shorthand kind="init"
          key: Identifier[3864,3865] name="c"
          value: AssignmentPattern[3864,3869]
            left: Identifier[3864,3865] name="c"
            right: Literal[3868,3869] value=1 raw="1"
        properties[1]: Property[3871,3879] kind="init"
          key: Identifier[3871,3872] name="d"
          value: ObjectPattern[3874,3879]
            properties: Property[3876,3877] shorthand kind="init"
              key: Identifier[3876,3877] name="e"
              value: Identifier[3876,3877] name="e"
      body: BlockStatement[3886,3888]
  body[113]: BlockStatement[3891,3944]
    body: FunctionDeclaration[3894,3942]
      id: Identifier[3903,3904] name="f"
      params[0]: Identifier[3905,3913] name="readonly"
      params[1]: Identifier[3915,3922] name="declare"
      params[2]: Identifier[3924,3932] name="abstract"
      params[3]: Identifier[3934,3938] name="type"
      body: BlockStatement[3940,3942]
```

## prints {"mode":"beautify"}: code

```
function f(a) {}
{
  function f(a) {}
}
{
  function f(a = "b") {}
}
{
  function f(a = 1, b, ...d) {}
}
{
  function f() {}
}
{
  function f(b) {}
}
{
  function f() {}
}
{
  function f({ a, b }) {}
}
{
  function f({ a, b } = {}) {}
}
{
  function f([a, b] = []) {}
}
{
  function f([a, b]) {}
}
{
  function f(...[a, b]) {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  function f() {}
}
{
  async function f() {}
}
{
  async function f(a) {
    await a;
  }
}
{
  function* f() {
    yield 1;
  }
}
{
  async function* f() {}
}
{
  function f(a) {}
}
{
  function f(a) {}
}
{
  const f = function (a) {};
}
{
  const f = function (a) {
    return a;
  };
}
{
  const f = function g() {};
}
{
  const f = async function* () {};
}
{
  const f = (a) => c;
}
{
  const f = (a) => d;
}
{
  const f = (a) => c;
}
{
  const f = (a) => c;
}
{
  const f = (a = 1, b) => d;
}
{
  const f = (...a) => c;
}
{
  const f = ({ a }) => c;
}
{
  const f = ({ a } = {}) => c;
}
{
  const f = ([a]) => c;
}
{
  const f = (a) => a;
}
{
  const f = (a) => a;
}
{
  const f = (a) => a;
}
{
  const f = (a) => a;
}
{
  const f = (a) => a;
}
{
  const f = async (a) => c;
}
{
  const f = async (a) => d;
}
{
  const f = async (a) => a;
}
{
  const f = async (a) => a;
}
{
  const f = async (a) => a;
}
{
  const f = (a) => c;
}
{
  const f = (a) => c;
}
{
  const f = (a) => {};
}
{
  const f = () => {};
}
{
  const f = () => ({ a: 1 });
}
{
  const f = () => c;
}
{
  const f = () => c;
}
{
  const f = () => () => b;
}
{
  const f = (a) => c;
}
{
  const f = (a, c = (d) => f) => g;
}
{
  const f = (a) => c;
}
{
  const f = (a, d) => f;
}
a ? b : (c) => d;
a ? (b) => d : e;
a ? (b, c) : d;
a ? (b) => c : d;
a ? (b) => d : (e) => g;
a ? async (b) => d : e;
a ? b : (c) => e;
a ? { b: c } : d;
a ? b = (c) => e : f;
a ? (b, c) => e : f;
a ? (b) => d : e;
a ? b ? c : d : e;
a ? b ? c : (d) => f : g;
a ? (b) => d : e;
a ? (x) => (y) => w : v;
a ? b(c) : d;
(a) => c;
((a) => c)(d);
f((a) => c, (d) => f);
f(a, (b) => d);
new Foo((a) => d);
[(a) => c, (d) => f];
({ a: (b) => d, e: (f) => h });
(
  {
    a(b) {},
    async e(f) {},
    * g() {},
    get i() {
      return 1;
    },
    set i(k) {}
  }
);
({ a() {}, [b]() {}, c() {}, 1() {} });
({ get: 1, set: 2, async: 3, type: 4, get() {}, set() {}, async() {} });
({ async* a() {} });
async(a);
async(a, b);
async(a);
async < b;
async(c);
async < b > c;
{
  const f = async function (a) {};
}
for (const a = (b) => d; ;) {}
(async (a) => d)();
((a) => a)(1);
{
  function f(a = c) {}
}
{
  function f(a = undefined, { c = 1, d: { e } }) {}
}
{
  function f(readonly, declare, abstract, type) {}
}
```

## prints {"mode":"minify"}: code

```
function f(a){}{function f(a){}}{function f(a="b"){}}{function f(a=1,b,...d){}}{function f(){}}{function f(b){}}{function f(){}}{function f({a,b}){}}{function f({a,b}={}){}}{function f([a,b]=[]){}}{function f([a,b]){}}{function f(...[a,b]){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{function f(){}}{async function f(){}}{async function f(a){await a}}{function*f(){yield 1}}{async function*f(){}}{function f(a){}}{function f(a){}}{const f=function(a){}}{const f=function(a){return a}}{const f=function g(){}}{const f=async function*(){}}{const f=a=>c}{const f=a=>d}{const f=a=>c}{const f=a=>c}{const f=(a=1,b)=>d}{const f=(...a)=>c}{const f=({a})=>c}{const f=({a}={})=>c}{const f=([a])=>c}{const f=a=>a}{const f=a=>a}{const f=a=>a}{const f=a=>a}{const f=a=>a}{const f=async a=>c}{const f=async a=>d}{const f=async a=>a}{const f=async a=>a}{const f=async a=>a}{const f=a=>c}{const f=a=>c}{const f=a=>{}}{const f=()=>{}}{const f=()=>({a:1})}{const f=()=>c}{const f=()=>c}{const f=()=>()=>b}{const f=a=>c}{const f=(a,c=d=>f)=>g}{const f=a=>c}{const f=(a,d)=>f}a?b:c=>d;a?b=>d:e;a?(b,c):d;a?b=>c:d;a?b=>d:e=>g;a?async b=>d:e;a?b:c=>e;a?{b:c}:d;a?b=c=>e:f;a?(b,c)=>e:f;a?b=>d:e;a?b?c:d:e;a?b?c:d=>f:g;a?b=>d:e;a?x=>y=>w:v;a?b(c):d;a=>c;(a=>c)(d);f(a=>c,d=>f);f(a,b=>d);new Foo(a=>d);[a=>c,d=>f];({a:b=>d,e:f=>h});({a(b){},async e(f){},*g(){},get i(){return 1},set i(k){}});({a(){},[b](){},c(){},1(){}});({get:1,set:2,async:3,type:4,get(){},set(){},async(){}});({async*a(){}});async(a);async(a,b);async(a);async<b;async(c);async<b>c;{const f=async function(a){}}for(const a=b=>d;;){}(async a=>d)();(a=>a)(1);{function f(a=c){}}{function f(a=undefined,{c=1,d:{e}}){}}{function f(readonly,declare,abstract,type){}}
```

## prints {"mode":"copy"}: code

```
function f(a        )       {}
{
	function f(a         ) {}
}
{
	function f(a         = "b") {}
}
{
	function f(a = 1, b    , ...d     ) {}
}
{
	function f(       ) {}
}
{
	function f(         b   ) {}
}
{
	function f(    ) {}
}
{
	function f({ a, b }   ) {}
}
{
	function f({ a, b }    = {}) {}
}
{
	function f([a, b]    = []) {}
}
{
	function f([a, b]    ) {}
}
;                           
{
	function f(...[a, b]   ) {}
}
{
	function f   () {}
}
{
	function f      () {}
}
{
	function f    () {}
}
{
	function f             () {}
}
{
	function f       () {}
}
{
	function f                 () {}
}
{
	function f         () {}
}
{
	function f                              () {}
}
{
	function f()                 {}
}
{
	function f()            {}
}
{
	function f()         {}
}
{
	function f()            {}
}
{
	function f()               {}
}
{
	function f()          {}
}
{
	function f()     {}
}
{
	function f()           {}
}
{
	function f()     {}
}
{
	function f()          {}
}
{
	function f()         {}
}
{
	function f()           {}
}
{
	function f()                {}
}
{
	async function f()             {}
}
{
	async function f   (a   )             { await a; }
}
{
	function* f()               { yield 1; }
}
{
	async function* f   ()                    {}
}
;                           
{
	;                          
	;                    
	;                    
	function f(a) {}
}
{
	;                            function f(a     ) {}
}
;                     
{
	const f = function (a   )    {};
}
{
	const f = function    (a   )    { return a; };
}
{
	const f = function g   (       ) {};
}
{
	const f = async function*    ()    {};
}
{
	const f = (a   ) => c;
}
{
	const f = (a   )    => d;
}
{
	const f = (a    ) => c;
}
{
	const f = (a ) => c;
}
{
	const f = (a = 1, b    ) => d;
}
{
	const f = (...a     ) => c;
}
{
	const f = ({ a }   ) => c;
}
{
	const f = ({ a }    = {}) => c;
}
{
	const f = ([a]   ) => c;
}
{
	const f =    (a   ) => a;
}
{
	const f =     (a   ) => a;
}
{
	const f =              (a   )    => a;
}
{
	const f =          (a   ) => a;
}
{
	const f =           (a   )    => a;
}
{
	const f = async (a   ) => c;
}
{
	const f = async (a   )             => d;
}
{
	const f = async    (a   ) => a;
}
{
	const f = async     (a   )             => a;
}
{
	const f = async a => a;
}
{
	const f = (a)         => c;
}
{
	const f = (a)            => c;
}
{
	const f = (a)                 => {};
}
{
	const f = ()       => {};
}
{
	const f = ()           => ({ a: 1 });
}
{
	const f = ()         => c;
}
{
	const f = ()      => c;
}
{
	const f = () => ()    => b;
}
{
	const f = (a         ) => c;
}
{
	const f = (a   , c = (d   ) => f) => g;
}
{
	const f = (a   ,) => c;
}
{
	const f = (a          , d     ) => f;
}
a ? (b) : c => d;
a ? (b)    => d : e;
a ? (b, c) : d;
a ? (b) => c : d;
a ? (b)    => d : (e)    => g;
a ? async (b)             => d : e;
a ? (b) : (c)     => e;
a ? { b: (c) } : d;
a ? (b = (c   ) => e) : f;
a ? (b, c)    => e : f;
a ? ((b)    => d) : e;
a ? b ? (c) : (d) : (e);
a ? b ? (c) : (d)    => f : g;
a ?    (b   )    => d : e;
a ? x => (y)    => w : v;
a ? (b)(c) : d;
(a   ) => c;
((a   ) => c)(d);
f((a   ) => c, (d)    => f);
f(a, (b    ) => d);
new Foo((a   )    => d);
[(a   ) => c, (d)    => f];
({ a: (b   ) => d, e: (f)    => h });
({ a(b   )    {}, async e   (f   )             {}, *g()    {}, get i()    { return 1 }, set i(k   ) {} });
({ a   () {}, [b]   () {}, "c"   () {}, 1   () {} });
({ get: 1, set: 2, async: 3, type: 4, get   () {}, set   () {}, async   () {} });
({ async *a   ()    {} });
async (a);
async(a, b);
async   (a);
async < b;
async       (c);
async < b > c;
{
	const f = async function (a   ) {};
}
for (const a = (b)    => d;;) {}
(async (a   )             => d)();
(   (a   ) => a)(1);
{
	function f(a    = c     ) {}
}
{
	function f(a                = undefined, { c = 1, d: { e } }   ) {}
}
{
	function f(readonly, declare, abstract, type) {}
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
function f(a: string): void {}
{
  function f(a?: string) {}
}
{
  function f(a: string = "b") {}
}
{
  function f(a = 1, b?: c, ...d: e[]) {}
}
{
  function f(this: A) {}
}
{
  function f(this: A, b: c) {}
}
{
  function f(this) {}
}
{
  function f({ a, b }: C) {}
}
{
  function f({ a, b }: C = {}) {}
}
{
  function f([a, b]: C = []) {}
}
{
  function f([a, b]?: C) {}
}
function f({ a }?: C): void;
{
  function f(...[a, b]: C) {}
}
{
  function f<T>() {}
}
{
  function f<T, U>() {}
}
{
  function f<T>() {}
}
{
  function f<T extends U>() {}
}
{
  function f<T = U>() {}
}
{
  function f<T extends U = V>() {}
}
{
  function f<const T>() {}
}
{
  function f<const T extends readonly a[]>() {}
}
{
  function f(): asserts a is b {}
}
{
  function f(): asserts a {}
}
{
  function f(): a is b {}
}
{
  function f(): this is b {}
}
{
  function f(): asserts this {}
}
{
  function f(): asserts {}
}
{
  function f(): is {}
}
{
  function f(): { a: b } {}
}
{
  function f(): {} {}
}
{
  function f(): () => a {}
}
{
  function f(): a.b<c> {}
}
{
  function f(): typeof a {}
}
{
  function f(): unique symbol {}
}
{
  async function f(): Promise<a> {}
}
{
  async function f<T>(a: T): Promise<T> {
    await a;
  }
}
{
  function* f(): Generator<a> {
    yield 1;
  }
}
{
  async function* f<T>(): AsyncGenerator<T> {}
}
function f(a: string): void;
{
  function f(a: string): void;
  function f(a: string);
  function f(a: number);
  function f(a) {}
}
{
  function f(a: string): void;
  function f(a: any) {}
}
async function f(): a;
{
  const f = function (a: b): c {};
}
{
  const f = function <T>(a: T): T {
    return a;
  };
}
{
  const f = function g<T>(this: A) {};
}
{
  const f = async function* <T>(): b {};
}
{
  const f = (a: b) => c;
}
{
  const f = (a: b): c => d;
}
{
  const f = (a?: b) => c;
}
{
  const f = (a?) => c;
}
{
  const f = (a = 1, b?: c) => d;
}
{
  const f = (...a: b[]) => c;
}
{
  const f = ({ a }: B) => c;
}
{
  const f = ({ a }: B = {}) => c;
}
{
  const f = ([a]: B) => c;
}
{
  const f = <T>(a: T) => a;
}
{
  const f = <T>(a: T) => a;
}
{
  const f = <T extends U>(a: T): T => a;
}
{
  const f = <const T>(a: T) => a;
}
{
  const f = <T, U = T>(a: T): U => a;
}
{
  const f = async (a: b) => c;
}
{
  const f = async (a: b): Promise<c> => d;
}
{
  const f = async <T>(a: T) => a;
}
{
  const f = async <T>(a: T): Promise<T> => a;
}
{
  const f = async (a) => a;
}
{
  const f = (a): a is b => c;
}
{
  const f = (a): asserts a => c;
}
{
  const f = (a): asserts a is b => {};
}
{
  const f = (): void => {};
}
{
  const f = (): { a: b } => ({ a: 1 });
}
{
  const f = (): [a, b] => c;
}
{
  const f = (): "a" => c;
}
{
  const f = () => (): a => b;
}
{
  const f = (a: () => b) => c;
}
{
  const f = (a: b, c = (d: e) => f) => g;
}
{
  const f = (a: b) => c;
}
{
  const f = (a: { b: c }, d: [e]) => f;
}
a ? b : (c) => d;
a ? (b): c => d : e;
a ? (b, c) : d;
a ? (b) => c : d;
a ? (b): c => d : (e): f => g;
a ? async (b): Promise<c> => d : e;
a ? b : (c): d => e;
a ? { b: c } : d;
a ? b = (c: d) => e : f;
a ? (b, c): d => e : f;
a ? (b): c => d : e;
a ? b ? c : d : e;
a ? b ? c : (d): e => f : g;
a ? <T>(b: T): c => d : e;
a ? (x) => (y): z => w : v;
a ? b(c) : d;
(a: b) => c;
((a: b) => c)(d);
f((a: b) => c, (d): e => f);
f(a, (b?: c) => d);
new Foo((a: b): c => d);
[(a: b) => c, (d): e => f];
({ a: (b: c) => d, e: (f): g => h });
(
  {
    a(b: c): d {},
    async e<T>(f: T): Promise<T> {},
    * g(): h {},
    get i(): j {
      return 1;
    },
    set i(k: l) {}
  }
);
({ a<T>() {}, [b]<T>() {}, c<T>() {}, 1<T>() {} });
(
  { get: 1, set: 2, async: 3, type: 4, get<T>() {}, set<T>() {}, async<T>() {} }
);
({ async* a<T>(): b {} });
async(a);
async(a, b);
async<T>(a);
async < b;
async<b>(c);
(async < b) > c;
{
  const f = async function (a: b) {};
}
for (const a = (b): c => d; ;) {}
(async (a: b): Promise<c> => d)();
(<T>(a: T) => a)(1);
{
  function f(a: b = c as d) {}
}
{
  function f(a: b | undefined = undefined, { c = 1, d: { e } }: F) {}
}
{
  function f(readonly, declare, abstract, type) {}
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
function f(a:string):void{}{function f(a?:string){}}{function f(a:string="b"){}}{function f(a=1,b?:c,...d:e[]){}}{function f(this:A){}}{function f(this:A,b:c){}}{function f(this){}}{function f({a,b}:C){}}{function f({a,b}:C={}){}}{function f([a,b]:C=[]){}}{function f([a,b]?:C){}}function f({a}?:C):void;{function f(...[a,b]:C){}}{function f<T>(){}}{function f<T,U>(){}}{function f<T>(){}}{function f<T extends U>(){}}{function f<T=U>(){}}{function f<T extends U=V>(){}}{function f<const T>(){}}{function f<const T extends readonly a[]>(){}}{function f():asserts a is b{}}{function f():asserts a{}}{function f():a is b{}}{function f():this is b{}}{function f():asserts this{}}{function f():asserts{}}{function f():is{}}{function f():{a:b}{}}{function f():{}{}}{function f():()=>a{}}{function f():a.b<c>{}}{function f():typeof a{}}{function f():unique symbol{}}{async function f():Promise<a>{}}{async function f<T>(a:T):Promise<T>{await a}}{function*f():Generator<a>{yield 1}}{async function*f<T>():AsyncGenerator<T>{}}function f(a:string):void;{function f(a:string):void;function f(a:string);function f(a:number);function f(a){}}{function f(a:string):void;function f(a:any){}}async function f():a;{const f=function(a:b):c{}}{const f=function<T>(a:T):T{return a}}{const f=function g<T>(this:A){}}{const f=async function*<T>():b{}}{const f=(a:b)=>c}{const f=(a:b):c=>d}{const f=(a?:b)=>c}{const f=(a?)=>c}{const f=(a=1,b?:c)=>d}{const f=(...a:b[])=>c}{const f=({a}:B)=>c}{const f=({a}:B={})=>c}{const f=([a]:B)=>c}{const f=<T>(a:T)=>a}{const f=<T>(a:T)=>a}{const f=<T extends U>(a:T):T=>a}{const f=<const T>(a:T)=>a}{const f=<T,U=T>(a:T):U=>a}{const f=async(a:b)=>c}{const f=async(a:b):Promise<c>=>d}{const f=async<T>(a:T)=>a}{const f=async<T>(a:T):Promise<T>=>a}{const f=async a=>a}{const f=(a):a is b=>c}{const f=(a):asserts a=>c}{const f=(a):asserts a is b=>{}}{const f=():void=>{}}{const f=():{a:b}=>({a:1})}{const f=():[a,b]=>c}{const f=():"a"=>c}{const f=()=>():a=>b}{const f=(a:()=>b)=>c}{const f=(a:b,c=(d:e)=>f)=>g}{const f=(a:b)=>c}{const f=(a:{b:c},d:[e])=>f}a?b:(c)=>d;a?(b):c=>d:e;a?(b,c):d;a?(b)=>c:d;a?(b):c=>d:(e):f=>g;a?async(b):Promise<c>=>d:e;a?b:(c):d=>e;a?{b:c}:d;a?b=(c:d)=>e:f;a?(b,c):d=>e:f;a?(b):c=>d:e;a?b?c:d:e;a?b?c:(d):e=>f:g;a?<T>(b:T):c=>d:e;a?(x)=>(y):z=>w:v;a?b(c):d;(a:b)=>c;((a:b)=>c)(d);f((a:b)=>c,(d):e=>f);f(a,(b?:c)=>d);new Foo((a:b):c=>d);[(a:b)=>c,(d):e=>f];({a:(b:c)=>d,e:(f):g=>h});({a(b:c):d{},async e<T>(f:T):Promise<T>{},*g():h{},get i():j{return 1},set i(k:l){}});({a<T>(){},[b]<T>(){},c<T>(){},1<T>(){}});({get:1,set:2,async:3,type:4,get<T>(){},set<T>(){},async<T>(){}});({async*a<T>():b{}});async(a);async(a,b);async<T>(a);async<b;async<b>(c);(async<b)>c;{const f=async function(a:b){}}for(const a=(b):c=>d;;){}(async(a:b):Promise<c>=>d)();(<T>(a:T)=>a)(1);{function f(a:b=c as d){}}{function f(a:b|undefined=undefined,{c=1,d:{e}}:F){}}{function f(readonly,declare,abstract,type){}}
```

## blanks: code

```
a     ;
a       ;
a         ;
"a"         ;
[1, 2]         ;
({ a: 1 })         ;
a          ;
a         ;
a         ;
a       ;
a          ;
a           ;
(a     ).c;
(a     )[c];
(a     )();
new (a     )();
a.b     ;
a + b     ;
a      + c;
a      === c;
a === b     ;
a < b     ;
a      > c;
a      >= c;
a      >> c;
a      >>> c;
a      && c;
a && b     ;
a || b      || d;
a ?? b     ;
a      ?? c;
a      ? c : d;
a ? b      : d     ;
a ? b                        : g;
a, b     , d;
!a     ;
typeof a     ;
await a     ;
-a     ;
a++     ;
a ** b     ;
a      ** c;
a in b     ;
a      in c;
a instanceof b     ;
a      instanceof c;
a            ;
a                 ;
a                 ;
a             ;
a             ;
a      ;
as      ;
satisfies                    ;
a
as (b);
a
satisfies (b);
as;
satisfies;
as = 1;
as(1);
as.b;
as[1];
satisfies(a);
f(a     , c            );
[a     , ...c     ];
({ a: b     , ...d     , [f     ]: h });
`${a     }`;
return1     ;
throw1     ;
a ;
a  ;
a .b;
a .b .c ;
a [0];
a ();
a (b) ;
a?.b ;
a?.b .c;
a?.b .c .d;
(a?.b) .c;
a?.[b] .c;
a?.b ();
a?.() .b;
a ?.b;
a [b]?.c ;
a `b`;
new a ();
new a .b();
a      ;
a ++;
++a ;
a  + b ;
a  = b;
a  += b;
a!=b;
a!==b;
a  ==b;
a   ;
a 
b;
a
!b;
(a ) = b;
(a     ) = c;
(a            ) = c;
(a     ) += c;
(a     )++;
--(a     );
[a     ] = c;
[a ] = c;
[(a     )] = c;
[a  = 1] = c;
({ a: b      } = d);
({ a: b  } = d);
({ a: (b     ) } = d);
({ a: b  = 1 } = d);
for (a      of c) {}
for ((a     ) of c) {}
for ((a     ) in c) {}
for (a  of b) {}
delete a .b;
delete (a     ).c;
void a     ;
a < b > c;
a   (c);
a      (d);
a   ;
a   ?.();
a?.   (c);
a?.b   (d);
a?.[b]   (d);
a.b   (d);
a.b   ;
a   `c`;
a.b   `d`;
new a   ;
new a   ();
new a.b   (d);
new a         ();
new (a   )();
a   (c)   (e);
a      (d);
a         (e);
a      ;
a<b>=c;
a<b>>c;
a < b, c > d;
a          (d);
f(a < b, c > d);
f(a          (d));
f(a   , c);
[a   , c   ];
a   
c;
a   
(c);
a    ? c : d;
a    || c;
a    && c;
a        ;
a    == c;
a<b> + c;
a<b> - c;
a<b> !c;
a    in c;
a    instanceof c;
a<b> [c];
a         (c);
a          (d);
a     (c);
a    (b);
a          (c);
a       (d);
a     (c);
a     (c);
a      (b);
super1   (b);
import("a")     ;
import.meta     ;
this     ;
this .a;
(this     ).b;
null ;
undefined            ;
(function () {}     );
(class {}     );
(() => {})     ;
() => a     ;
() => ({})     ;
async () => await a     ;
a = b     ;
a = b ;
let a = b     , d = e ;
{
	let a = b            ;
}
yield1     ;
(yield1);
(a     , c     );
((a     ));
((a)     );
(a)     ;
(a, b)     ;
(a)            ;
if (a     ) {}
if (a ) {}
while (a     ) {}
switch (a     ) { case c     : }
throw a     ;
return1 ;
a     
c;
a       
c;
a     ;/c/;
a     
/c/g;
a /b/c;
a  / b;
(a     ) / c / d;
a      / c;
a        / 2;
a       / 2;
let x = a ;   
[c];
{
	let x = a ;   
	(c);
}
{
	let x = a 
	(c);
}
{
	let x = a ;   
	`c`;
}
{
	let x = a     
	++c;
}
a?.b     ;
a?.b ;
a?.b   () .d;

```

## writes TypeScript's nodes: tree

```
Program[0,2978] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: TSAsExpression[0,6]
      expression: Identifier[0,1] name="a"
      typeAnnotation: TSTypeReference[5,6]
        typeName: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[8,17]
    expression: TSAsExpression[8,16]
      expression: Identifier[8,9] name="a"
      typeAnnotation: TSAnyKeyword[13,16]
  body[2]: ExpressionStatement[18,29]
    expression: TSAsExpression[18,28]
      expression: Identifier[18,19] name="a"
      typeAnnotation: TSTypeReference[23,28]
        typeName: Identifier[23,28] name="const"
  body[3]: ExpressionStatement[30,43]
    expression: TSAsExpression[30,42]
      expression: Literal[30,33] value="a" raw="\"a\""
      typeAnnotation: TSTypeReference[37,42]
        typeName: Identifier[37,42] name="const"
  body[4]: ExpressionStatement[44,60]
    expression: TSAsExpression[44,59]
      expression: ArrayExpression[44,50]
        elements[0]: Literal[45,46] value=1 raw="1"
        elements[1]: Literal[48,49] value=2 raw="2"
      typeAnnotation: TSTypeReference[54,59]
        typeName: Identifier[54,59] name="const"
  body[5]: ExpressionStatement[61,81]
    expression: TSAsExpression[61,80]
      expression: ObjectExpression[62,70]
        properties: Property[64,68] kind="init"
          key: Identifier[64,65] name="a"
          value: Literal[67,68] value=1 raw="1"
      typeAnnotation: TSTypeReference[75,80]
        typeName: Identifier[75,80] name="const"
  body[6]: ExpressionStatement[82,94]
    expression: TSAsExpression[82,93]
      expression: TSAsExpression[82,88]
        expression: Identifier[82,83] name="a"
        typeAnnotation: TSTypeReference[87,88]
          typeName: Identifier[87,88] name="b"
      typeAnnotation: TSTypeReference[92,93]
        typeName: Identifier[92,93] name="c"
  body[7]: ExpressionStatement[95,106]
    expression: TSAsExpression[95,105]
      expression: Identifier[95,96] name="a"
      typeAnnotation: TSUnionType[100,105]
        types[0]: TSTypeReference[100,101]
          typeName: Identifier[100,101] name="b"
        types[1]: TSTypeReference[104,105]
          typeName: Identifier[104,105] name="c"
  body[8]: ExpressionStatement[107,118]
    expression: TSAsExpression[107,117]
      expression: Identifier[107,108] name="a"
      typeAnnotation: TSIntersectionType[112,117]
        types[0]: TSTypeReference[112,113]
          typeName: Identifier[112,113] name="b"
        types[1]: TSTypeReference[116,117]
          typeName: Identifier[116,117] name="c"
  body[9]: ExpressionStatement[119,128]
    expression: TSAsExpression[119,127]
      expression: Identifier[119,120] name="a"
      typeAnnotation: TSArrayType[124,127]
        elementType: TSTypeReference[124,125]
          typeName: Identifier[124,125] name="b"
  body[10]: ExpressionStatement[129,141]
    expression: TSAsExpression[129,140]
      expression: Identifier[129,130] name="a"
      typeAnnotation: TSIndexedAccessType[134,140]
        objectType: TSTypeReference[134,135]
          typeName: Identifier[134,135] name="b"
        indexType: TSLiteralType[136,139]
          literal: Literal[136,139] value="c" raw="\"c\""
  body[11]: ExpressionStatement[142,155]
    expression: TSAsExpression[142,154]
      expression: Identifier[142,143] name="a"
      typeAnnotation: TSFunctionType[147,154]
        returnType: TSTypeAnnotation[150,154]
          typeAnnotation: TSTypeReference[153,154]
            typeName: Identifier[153,154] name="c"
  body[12]: ExpressionStatement[156,167]
    expression: MemberExpression[156,166]
      object: TSAsExpression[157,163]
        expression: Identifier[157,158] name="a"
        typeAnnotation: TSTypeReference[162,163]
          typeName: Identifier[162,163] name="b"
      property: Identifier[165,166] name="c"
  body[13]: ExpressionStatement[168,180]
    expression: MemberExpression[168,179] computed
      object: TSAsExpression[169,175]
        expression: Identifier[169,170] name="a"
        typeAnnotation: TSTypeReference[174,175]
          typeName: Identifier[174,175] name="b"
      property: Identifier[177,178] name="c"
  body[14]: ExpressionStatement[181,192]
    expression: CallExpression[181,191]
      callee: TSAsExpression[182,188]
        expression: Identifier[182,183] name="a"
        typeAnnotation: TSTypeReference[187,188]
          typeName: Identifier[187,188] name="b"
  body[15]: ExpressionStatement[193,208]
    expression: NewExpression[193,207]
      callee: TSAsExpression[198,204]
        expression: Identifier[198,199] name="a"
        typeAnnotation: TSTypeReference[203,204]
          typeName: Identifier[203,204] name="b"
  body[16]: ExpressionStatement[209,218]
    expression: TSAsExpression[209,217]
      expression: MemberExpression[209,212]
        object: Identifier[209,210] name="a"
        property: Identifier[211,212] name="b"
      typeAnnotation: TSTypeReference[216,217]
        typeName: Identifier[216,217] name="c"
  body[17]: ExpressionStatement[219,230]
    expression: TSAsExpression[219,229]
      expression: BinaryExpression[219,224] operator="+"
        left: Identifier[219,220] name="a"
        right: Identifier[223,224] name="b"
      typeAnnotation: TSTypeReference[228,229]
        typeName: Identifier[228,229] name="c"
  body[18]: ExpressionStatement[231,242]
    expression: BinaryExpression[231,241] operator="+"
      left: TSAsExpression[231,237]
        expression: Identifier[231,232] name="a"
        typeAnnotation: TSTypeReference[236,237]
          typeName: Identifier[236,237] name="b"
      right: Identifier[240,241] name="c"
  body[19]: ExpressionStatement[243,256]
    expression: BinaryExpression[243,255] operator="==="
      left: TSAsExpression[243,249]
        expression: Identifier[243,244] name="a"
        typeAnnotation: TSTypeReference[248,249]
          typeName: Identifier[248,249] name="b"
      right: Identifier[254,255] name="c"
  body[20]: ExpressionStatement[257,270]
    expression: BinaryExpression[257,269] operator="==="
      left: Identifier[257,258] name="a"
      right: TSAsExpression[263,269]
        expression: Identifier[263,264] name="b"
        typeAnnotation: TSTypeReference[268,269]
          typeName: Identifier[268,269] name="c"
  body[21]: ExpressionStatement[271,282]
    expression: TSAsExpression[271,281]
      expression: BinaryExpression[271,276] operator="<"
        left: Identifier[271,272] name="a"
        right: Identifier[275,276] name="b"
      typeAnnotation: TSTypeReference[280,281]
        typeName: Identifier[280,281] name="c"
  body[22]: ExpressionStatement[283,294]
    expression: BinaryExpression[283,293] operator=">"
      left: TSAsExpression[283,289]
        expression: Identifier[283,284] name="a"
        typeAnnotation: TSTypeReference[288,289]
          typeName: Identifier[288,289] name="b"
      right: Identifier[292,293] name="c"
  body[23]: ExpressionStatement[295,307]
    expression: BinaryExpression[295,306] operator=">="
      left: TSAsExpression[295,301]
        expression: Identifier[295,296] name="a"
        typeAnnotation: TSTypeReference[300,301]
          typeName: Identifier[300,301] name="b"
      right: Identifier[305,306] name="c"
  body[24]: ExpressionStatement[308,320]
    expression: BinaryExpression[308,319] operator=">>"
      left: TSAsExpression[308,314]
        expression: Identifier[308,309] name="a"
        typeAnnotation: TSTypeReference[313,314]
          typeName: Identifier[313,314] name="b"
      right: Identifier[318,319] name="c"
  body[25]: ExpressionStatement[321,334]
    expression: BinaryExpression[321,333] operator=">>>"
      left: TSAsExpression[321,327]
        expression: Identifier[321,322] name="a"
        typeAnnotation: TSTypeReference[326,327]
          typeName: Identifier[326,327] name="b"
      right: Identifier[332,333] name="c"
  body[26]: ExpressionStatement[335,347]
    expression: LogicalExpression[335,346] operator="&&"
      left: TSAsExpression[335,341]
        expression: Identifier[335,336] name="a"
        typeAnnotation: TSTypeReference[340,341]
          typeName: Identifier[340,341] name="b"
      right: Identifier[345,346] name="c"
  body[27]: ExpressionStatement[348,360]
    expression: LogicalExpression[348,359] operator="&&"
      left: Identifier[348,349] name="a"
      right: TSAsExpression[353,359]
        expression: Identifier[353,354] name="b"
        typeAnnotation: TSTypeReference[358,359]
          typeName: Identifier[358,359] name="c"
  body[28]: ExpressionStatement[361,378]
    expression: LogicalExpression[361,377] operator="||"
      left: LogicalExpression[361,372] operator="||"
        left: Identifier[361,362] name="a"
        right: TSAsExpression[366,372]
          expression: Identifier[366,367] name="b"
          typeAnnotation: TSTypeReference[371,372]
            typeName: Identifier[371,372] name="c"
      right: Identifier[376,377] name="d"
  body[29]: ExpressionStatement[379,391]
    expression: LogicalExpression[379,390] operator="??"
      left: Identifier[379,380] name="a"
      right: TSAsExpression[384,390]
        expression: Identifier[384,385] name="b"
        typeAnnotation: TSTypeReference[389,390]
          typeName: Identifier[389,390] name="c"
  body[30]: ExpressionStatement[392,404]
    expression: LogicalExpression[392,403] operator="??"
      left: TSAsExpression[392,398]
        expression: Identifier[392,393] name="a"
        typeAnnotation: TSTypeReference[397,398]
          typeName: Identifier[397,398] name="b"
      right: Identifier[402,403] name="c"
  body[31]: ExpressionStatement[405,420]
    expression: ConditionalExpression[405,419]
      test: TSAsExpression[405,411]
        expression: Identifier[405,406] name="a"
        typeAnnotation: TSTypeReference[410,411]
          typeName: Identifier[410,411] name="b"
      consequent: Identifier[414,415] name="c"
      alternate: Identifier[418,419] name="d"
  body[32]: ExpressionStatement[421,441]
    expression: ConditionalExpression[421,440]
      test: Identifier[421,422] name="a"
      consequent: TSAsExpression[425,431]
        expression: Identifier[425,426] name="b"
        typeAnnotation: TSTypeReference[430,431]
          typeName: Identifier[430,431] name="c"
      alternate: TSAsExpression[434,440]
        expression: Identifier[434,435] name="d"
        typeAnnotation: TSTypeReference[439,440]
          typeName: Identifier[439,440] name="e"
  body[33]: ExpressionStatement[442,475]
    expression: ConditionalExpression[442,474]
      test: Identifier[442,443] name="a"
      consequent: TSAsExpression[446,470]
        expression: Identifier[446,447] name="b"
        typeAnnotation: TSConditionalType[451,470]
          checkType: TSTypeReference[451,452]
            typeName: Identifier[451,452] name="c"
          extendsType: TSTypeReference[461,462]
            typeName: Identifier[461,462] name="d"
          trueType: TSTypeReference[465,466]
            typeName: Identifier[465,466] name="e"
          falseType: TSTypeReference[469,470]
            typeName: Identifier[469,470] name="f"
      alternate: Identifier[473,474] name="g"
  body[34]: ExpressionStatement[476,489]
    expression: SequenceExpression[476,488]
      expressions[0]: Identifier[476,477] name="a"
      expressions[1]: TSAsExpression[479,485]
        expression: Identifier[479,480] name="b"
        typeAnnotation: TSTypeReference[484,485]
          typeName: Identifier[484,485] name="c"
      expressions[2]: Identifier[487,488] name="d"
  body[35]: ExpressionStatement[490,498]
    expression: TSAsExpression[490,497]
      expression: UnaryExpression[490,492] prefix operator="!"
        argument: Identifier[491,492] name="a"
      typeAnnotation: TSTypeReference[496,497]
        typeName: Identifier[496,497] name="b"
  body[36]: ExpressionStatement[499,513]
    expression: TSAsExpression[499,512]
      expression: UnaryExpression[499,507] prefix operator="typeof"
        argument: Identifier[506,507] name="a"
      typeAnnotation: TSTypeReference[511,512]
        typeName: Identifier[511,512] name="b"
  body[37]: ExpressionStatement[514,527]
    expression: TSAsExpression[514,526]
      expression: AwaitExpression[514,521]
        argument: Identifier[520,521] name="a"
      typeAnnotation: TSTypeReference[525,526]
        typeName: Identifier[525,526] name="b"
  body[38]: ExpressionStatement[528,536]
    expression: TSAsExpression[528,535]
      expression: UnaryExpression[528,530] prefix operator="-"
        argument: Identifier[529,530] name="a"
      typeAnnotation: TSTypeReference[534,535]
        typeName: Identifier[534,535] name="b"
  body[39]: ExpressionStatement[537,546]
    expression: TSAsExpression[537,545]
      expression: UpdateExpression[537,540] operator="++"
        argument: Identifier[537,538] name="a"
      typeAnnotation: TSTypeReference[544,545]
        typeName: Identifier[544,545] name="b"
  body[40]: ExpressionStatement[547,559]
    expression: TSAsExpression[547,558]
      expression: BinaryExpression[547,553] operator="**"
        left: Identifier[547,548] name="a"
        right: Identifier[552,553] name="b"
      typeAnnotation: TSTypeReference[557,558]
        typeName: Identifier[557,558] name="c"
  body[41]: ExpressionStatement[560,572]
    expression: BinaryExpression[560,571] operator="**"
      left: TSAsExpression[560,566]
        expression: Identifier[560,561] name="a"
        typeAnnotation: TSTypeReference[565,566]
          typeName: Identifier[565,566] name="b"
      right: Identifier[570,571] name="c"
  body[42]: ExpressionStatement[573,585]
    expression: TSAsExpression[573,584]
      expression: BinaryExpression[573,579] operator="in"
        left: Identifier[573,574] name="a"
        right: Identifier[578,579] name="b"
      typeAnnotation: TSTypeReference[583,584]
        typeName: Identifier[583,584] name="c"
  body[43]: ExpressionStatement[586,598]
    expression: BinaryExpression[586,597] operator="in"
      left: TSAsExpression[586,592]
        expression: Identifier[586,587] name="a"
        typeAnnotation: TSTypeReference[591,592]
          typeName: Identifier[591,592] name="b"
      right: Identifier[596,597] name="c"
  body[44]: ExpressionStatement[599,619]
    expression: TSAsExpression[599,618]
      expression: BinaryExpression[599,613] operator="instanceof"
        left: Identifier[599,600] name="a"
        right: Identifier[612,613] name="b"
      typeAnnotation: TSTypeReference[617,618]
        typeName: Identifier[617,618] name="c"
  body[45]: ExpressionStatement[620,640]
    expression: BinaryExpression[620,639] operator="instanceof"
      left: TSAsExpression[620,626]
        expression: Identifier[620,621] name="a"
        typeAnnotation: TSTypeReference[625,626]
          typeName: Identifier[625,626] name="b"
      right: Identifier[638,639] name="c"
  body[46]: ExpressionStatement[641,655]
    expression: TSSatisfiesExpression[641,654]
      expression: Identifier[641,642] name="a"
      typeAnnotation: TSTypeReference[653,654]
        typeName: Identifier[653,654] name="b"
  body[47]: ExpressionStatement[656,675]
    expression: TSAsExpression[656,674]
      expression: TSSatisfiesExpression[656,669]
        expression: Identifier[656,657] name="a"
        typeAnnotation: TSTypeReference[668,669]
          typeName: Identifier[668,669] name="b"
      typeAnnotation: TSTypeReference[673,674]
        typeName: Identifier[673,674] name="c"
  body[48]: ExpressionStatement[676,695]
    expression: TSSatisfiesExpression[676,694]
      expression: TSAsExpression[676,682]
        expression: Identifier[676,677] name="a"
        typeAnnotation: TSTypeReference[681,682]
          typeName: Identifier[681,682] name="b"
      typeAnnotation: TSTypeReference[693,694]
        typeName: Identifier[693,694] name="c"
  body[49]: ExpressionStatement[696,711]
    expression: TSAsExpression[696,710]
      expression: Identifier[696,697] name="a"
      typeAnnotation: TSTypeReference[701,710]
        typeName: Identifier[701,710] name="satisfies"
  body[50]: ExpressionStatement[712,727]
    expression: TSSatisfiesExpression[712,726]
      expression: Identifier[712,713] name="a"
      typeAnnotation: TSTypeReference[724,726]
        typeName: Identifier[724,726] name="as"
  body[51]: ExpressionStatement[728,736]
    expression: TSAsExpression[728,735]
      expression: Identifier[728,729] name="a"
      typeAnnotation: TSTypeReference[733,735]
        typeName: Identifier[733,735] name="as"
  body[52]: ExpressionStatement[737,746]
    expression: TSAsExpression[737,745]
      expression: Identifier[737,739] name="as"
      typeAnnotation: TSTypeReference[743,745]
        typeName: Identifier[743,745] name="as"
  body[53]: ExpressionStatement[747,777]
    expression: TSSatisfiesExpression[747,776]
      expression: Identifier[747,756] name="satisfies"
      typeAnnotation: TSTypeReference[767,776]
        typeName: Identifier[767,776] name="satisfies"
  body[54]: ExpressionStatement[778,779]
    expression: Identifier[778,779] name="a"
  body[55]: ExpressionStatement[780,787]
    expression: CallExpression[780,786]
      callee: Identifier[780,782] name="as"
      arguments: Identifier[784,785] name="b"
  body[56]: ExpressionStatement[788,789]
    expression: Identifier[788,789] name="a"
  body[57]: ExpressionStatement[790,804]
    expression: CallExpression[790,803]
      callee: Identifier[790,799] name="satisfies"
      arguments: Identifier[801,802] name="b"
  body[58]: ExpressionStatement[805,808]
    expression: Identifier[805,807] name="as"
  body[59]: ExpressionStatement[809,819]
    expression: Identifier[809,818] name="satisfies"
  body[60]: ExpressionStatement[820,827]
    expression: AssignmentExpression[820,826] operator="="
      left: Identifier[820,822] name="as"
      right: Literal[825,826] value=1 raw="1"
  body[61]: ExpressionStatement[828,834]
    expression: CallExpression[828,833]
      callee: Identifier[828,830] name="as"
      arguments: Literal[831,832] value=1 raw="1"
  body[62]: ExpressionStatement[835,840]
    expression: MemberExpression[835,839]
      object: Identifier[835,837] name="as"
      property: Identifier[838,839] name="b"
  body[63]: ExpressionStatement[841,847]
    expression: MemberExpression[841,846] computed
      object: Identifier[841,843] name="as"
      property: Literal[844,845] value=1 raw="1"
  body[64]: ExpressionStatement[848,861]
    expression: CallExpression[848,860]
      callee: Identifier[848,857] name="satisfies"
      arguments: Identifier[858,859] name="a"
  body[65]: ExpressionStatement[862,887]
    expression: CallExpression[862,886]
      callee: Identifier[862,863] name="f"
      arguments[0]: TSAsExpression[864,870]
        expression: Identifier[864,865] name="a"
        typeAnnotation: TSTypeReference[869,870]
          typeName: Identifier[869,870] name="b"
      arguments[1]: TSSatisfiesExpression[872,885]
        expression: Identifier[872,873] name="c"
        typeAnnotation: TSTypeReference[884,885]
          typeName: Identifier[884,885] name="d"
  body[66]: ExpressionStatement[888,908]
    expression: ArrayExpression[888,907]
      elements[0]: TSAsExpression[889,895]
        expression: Identifier[889,890] name="a"
        typeAnnotation: TSTypeReference[894,895]
          typeName: Identifier[894,895] name="b"
      elements[1]: SpreadElement[897,906]
        argument: TSAsExpression[900,906]
          expression: Identifier[900,901] name="c"
          typeAnnotation: TSTypeReference[905,906]
            typeName: Identifier[905,906] name="d"
  body[67]: ExpressionStatement[909,949]
    expression: ObjectExpression[910,947]
      properties[0]: Property[912,921] kind="init"
        key: Identifier[912,913] name="a"
        value: TSAsExpression[915,921]
          expression: Identifier[915,916] name="b"
          typeAnnotation: TSTypeReference[920,921]
            typeName: Identifier[920,921] name="c"
      properties[1]: SpreadElement[923,932]
        argument: TSAsExpression[926,932]
          expression: Identifier[926,927] name="d"
          typeAnnotation: TSTypeReference[931,932]
            typeName: Identifier[931,932] name="e"
      properties[2]: Property[934,945] computed kind="init"
        key: TSAsExpression[935,941]
          expression: Identifier[935,936] name="f"
          typeAnnotation: TSTypeReference[940,941]
            typeName: Identifier[940,941] name="g"
        value: Identifier[944,945] name="h"
  body[68]: ExpressionStatement[950,962]
    expression: TemplateLiteral[950,961]
      quasis[0]: TemplateElement[951,951] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[960,960] value={"raw":"","cooked":""} tail
      expressions: TSAsExpression[953,959]
        expression: Identifier[953,954] name="a"
        typeAnnotation: TSTypeReference[958,959]
          typeName: Identifier[958,959] name="b"
  body[69]: ExpressionStatement[963,976]
    expression: TSAsExpression[963,975]
      expression: Identifier[963,970] name="return1"
      typeAnnotation: TSTypeReference[974,975]
        typeName: Identifier[974,975] name="a"
  body[70]: ExpressionStatement[977,989]
    expression: TSAsExpression[977,988]
      expression: Identifier[977,983] name="throw1"
      typeAnnotation: TSTypeReference[987,988]
        typeName: Identifier[987,988] name="a"
  body[71]: ExpressionStatement[990,993]
    expression: TSNonNullExpression[990,992]
      expression: Identifier[990,991] name="a"
  body[72]: ExpressionStatement[994,998]
    expression: TSNonNullExpression[994,997]
      expression: TSNonNullExpression[994,996]
        expression: Identifier[994,995] name="a"
  body[73]: ExpressionStatement[999,1004]
    expression: MemberExpression[999,1003]
      object: TSNonNullExpression[999,1001]
        expression: Identifier[999,1000] name="a"
      property: Identifier[1002,1003] name="b"
  body[74]: ExpressionStatement[1005,1014]
    expression: TSNonNullExpression[1005,1013]
      expression: MemberExpression[1005,1012]
        object: TSNonNullExpression[1005,1010]
          expression: MemberExpression[1005,1009]
            object: TSNonNullExpression[1005,1007]
              expression: Identifier[1005,1006] name="a"
            property: Identifier[1008,1009] name="b"
        property: Identifier[1011,1012] name="c"
  body[75]: ExpressionStatement[1015,1021]
    expression: MemberExpression[1015,1020] computed
      object: TSNonNullExpression[1015,1017]
        expression: Identifier[1015,1016] name="a"
      property: Literal[1018,1019] value=0 raw="0"
  body[76]: ExpressionStatement[1022,1027]
    expression: CallExpression[1022,1026]
      callee: TSNonNullExpression[1022,1024]
        expression: Identifier[1022,1023] name="a"
  body[77]: ExpressionStatement[1028,1035]
    expression: TSNonNullExpression[1028,1034]
      expression: CallExpression[1028,1033]
        callee: TSNonNullExpression[1028,1030]
          expression: Identifier[1028,1029] name="a"
        arguments: Identifier[1031,1032] name="b"
  body[78]: ExpressionStatement[1036,1042]
    expression: ChainExpression[1036,1041]
      expression: TSNonNullExpression[1036,1041]
        expression: MemberExpression[1036,1040] optional
          object: Identifier[1036,1037] name="a"
          property: Identifier[1039,1040] name="b"
  body[79]: ExpressionStatement[1043,1051]
    expression: ChainExpression[1043,1050]
      expression: MemberExpression[1043,1050]
        object: TSNonNullExpression[1043,1048]
          expression: MemberExpression[1043,1047] optional
            object: Identifier[1043,1044] name="a"
            property: Identifier[1046,1047] name="b"
        property: Identifier[1049,1050] name="c"
  body[80]: ExpressionStatement[1052,1063]
    expression: ChainExpression[1052,1062]
      expression: MemberExpression[1052,1062]
        object: TSNonNullExpression[1052,1060]
          expression: MemberExpression[1052,1059]
            object: TSNonNullExpression[1052,1057]
              expression: MemberExpression[1052,1056] optional
                object: Identifier[1052,1053] name="a"
                property: Identifier[1055,1056] name="b"
            property: Identifier[1058,1059] name="c"
        property: Identifier[1061,1062] name="d"
  body[81]: ExpressionStatement[1064,1074]
    expression: MemberExpression[1064,1073]
      object: TSNonNullExpression[1064,1071]
        expression: ChainExpression[1065,1069]
          expression: MemberExpression[1065,1069] optional
            object: Identifier[1065,1066] name="a"
            property: Identifier[1068,1069] name="b"
      property: Identifier[1072,1073] name="c"
  body[82]: ExpressionStatement[1075,1085]
    expression: ChainExpression[1075,1084]
      expression: MemberExpression[1075,1084]
        object: TSNonNullExpression[1075,1082]
          expression: MemberExpression[1075,1081] computed optional
            object: Identifier[1075,1076] name="a"
            property: Identifier[1079,1080] name="b"
        property: Identifier[1083,1084] name="c"
  body[83]: ExpressionStatement[1086,1094]
    expression: ChainExpression[1086,1093]
      expression: CallExpression[1086,1093]
        callee: TSNonNullExpression[1086,1091]
          expression: MemberExpression[1086,1090] optional
            object: Identifier[1086,1087] name="a"
            property: Identifier[1089,1090] name="b"
  body[84]: ExpressionStatement[1095,1104]
    expression: ChainExpression[1095,1103]
      expression: MemberExpression[1095,1103]
        object: TSNonNullExpression[1095,1101]
          expression: CallExpression[1095,1100] optional
            callee: Identifier[1095,1096] name="a"
        property: Identifier[1102,1103] name="b"
  body[85]: ExpressionStatement[1105,1111]
    expression: ChainExpression[1105,1110]
      expression: MemberExpression[1105,1110] optional
        object: TSNonNullExpression[1105,1107]
          expression: Identifier[1105,1106] name="a"
        property: Identifier[1109,1110] name="b"
  body[86]: ExpressionStatement[1112,1122]
    expression: ChainExpression[1112,1121]
      expression: TSNonNullExpression[1112,1121]
        expression: MemberExpression[1112,1120] optional
          object: MemberExpression[1112,1117] computed
            object: TSNonNullExpression[1112,1114]
              expression: Identifier[1112,1113] name="a"
            property: Identifier[1115,1116] name="b"
          property: Identifier[1119,1120] name="c"
  body[87]: ExpressionStatement[1123,1129]
    expression: TaggedTemplateExpression[1123,1128]
      tag: TSNonNullExpression[1123,1125]
        expression: Identifier[1123,1124] name="a"
      quasi: TemplateLiteral[1125,1128]
        quasis: TemplateElement[1126,1127] value={"raw":"b","cooked":"b"} tail
  body[88]: ExpressionStatement[1130,1139]
    expression: NewExpression[1130,1138]
      callee: TSNonNullExpression[1134,1136]
        expression: Identifier[1134,1135] name="a"
  body[89]: ExpressionStatement[1140,1151]
    expression: NewExpression[1140,1150]
      callee: MemberExpression[1144,1148]
        object: TSNonNullExpression[1144,1146]
          expression: Identifier[1144,1145] name="a"
        property: Identifier[1147,1148] name="b"
  body[90]: ExpressionStatement[1152,1160]
    expression: TSAsExpression[1152,1159]
      expression: TSNonNullExpression[1152,1154]
        expression: Identifier[1152,1153] name="a"
      typeAnnotation: TSTypeReference[1158,1159]
        typeName: Identifier[1158,1159] name="b"
  body[91]: ExpressionStatement[1161,1166]
    expression: UpdateExpression[1161,1165] operator="++"
      argument: TSNonNullExpression[1161,1163]
        expression: Identifier[1161,1162] name="a"
  body[92]: ExpressionStatement[1167,1172]
    expression: UpdateExpression[1167,1171] prefix operator="++"
      argument: TSNonNullExpression[1169,1171]
        expression: Identifier[1169,1170] name="a"
  body[93]: ExpressionStatement[1173,1181]
    expression: BinaryExpression[1173,1180] operator="+"
      left: TSNonNullExpression[1173,1175]
        expression: Identifier[1173,1174] name="a"
      right: TSNonNullExpression[1178,1180]
        expression: Identifier[1178,1179] name="b"
  body[94]: ExpressionStatement[1182,1189]
    expression: AssignmentExpression[1182,1188] operator="="
      left: TSNonNullExpression[1182,1184]
        expression: Identifier[1182,1183] name="a"
      right: Identifier[1187,1188] name="b"
  body[95]: ExpressionStatement[1190,1198]
    expression: AssignmentExpression[1190,1197] operator="+="
      left: TSNonNullExpression[1190,1192]
        expression: Identifier[1190,1191] name="a"
      right: Identifier[1196,1197] name="b"
  body[96]: ExpressionStatement[1199,1204]
    expression: BinaryExpression[1199,1203] operator="!="
      left: Identifier[1199,1200] name="a"
      right: Identifier[1202,1203] name="b"
  body[97]: ExpressionStatement[1205,1211]
    expression: BinaryExpression[1205,1210] operator="!=="
      left: Identifier[1205,1206] name="a"
      right: Identifier[1209,1210] name="b"
  body[98]: ExpressionStatement[1212,1219]
    expression: BinaryExpression[1212,1218] operator="=="
      left: TSNonNullExpression[1212,1214]
        expression: Identifier[1212,1213] name="a"
      right: Identifier[1217,1218] name="b"
  body[99]: ExpressionStatement[1220,1225]
    expression: TSNonNullExpression[1220,1223]
      expression: Identifier[1220,1221] name="a"
  body[100]: ExpressionStatement[1226,1228]
    expression: TSNonNullExpression[1226,1228]
      expression: Identifier[1226,1227] name="a"
  body[101]: ExpressionStatement[1229,1231]
    expression: Identifier[1229,1230] name="b"
  body[102]: ExpressionStatement[1232,1233]
    expression: Identifier[1232,1233] name="a"
  body[103]: ExpressionStatement[1234,1237]
    expression: UnaryExpression[1234,1236] prefix operator="!"
      argument: Identifier[1235,1236] name="b"
  body[104]: ExpressionStatement[1238,1247]
    expression: AssignmentExpression[1238,1246] operator="="
      left: TSNonNullExpression[1239,1241]
        expression: Identifier[1239,1240] name="a"
      right: Identifier[1245,1246] name="b"
  body[105]: ExpressionStatement[1248,1261]
    expression: AssignmentExpression[1248,1260] operator="="
      left: TSAsExpression[1249,1255]
        expression: Identifier[1249,1250] name="a"
        typeAnnotation: TSTypeReference[1254,1255]
          typeName: Identifier[1254,1255] name="b"
      right: Identifier[1259,1260] name="c"
  body[106]: ExpressionStatement[1262,1282]
    expression: AssignmentExpression[1262,1281] operator="="
      left: TSSatisfiesExpression[1263,1276]
        expression: Identifier[1263,1264] name="a"
        typeAnnotation: TSTypeReference[1275,1276]
          typeName: Identifier[1275,1276] name="b"
      right: Identifier[1280,1281] name="c"
  body[107]: ExpressionStatement[1283,1297]
    expression: AssignmentExpression[1283,1296] operator="+="
      left: TSAsExpression[1284,1290]
        expression: Identifier[1284,1285] name="a"
        typeAnnotation: TSTypeReference[1289,1290]
          typeName: Identifier[1289,1290] name="b"
      right: Identifier[1295,1296] name="c"
  body[108]: ExpressionStatement[1298,1309]
    expression: UpdateExpression[1298,1308] operator="++"
      argument: TSAsExpression[1299,1305]
        expression: Identifier[1299,1300] name="a"
        typeAnnotation: TSTypeReference[1304,1305]
          typeName: Identifier[1304,1305] name="b"
  body[109]: ExpressionStatement[1310,1321]
    expression: UpdateExpression[1310,1320] prefix operator="--"
      argument: TSAsExpression[1313,1319]
        expression: Identifier[1313,1314] name="a"
        typeAnnotation: TSTypeReference[1318,1319]
          typeName: Identifier[1318,1319] name="b"
  body[110]: ExpressionStatement[1322,1335]
    expression: AssignmentExpression[1322,1334] operator="="
      left: ArrayPattern[1322,1330]
        elements: TSAsExpression[1323,1329]
          expression: Identifier[1323,1324] name="a"
          typeAnnotation: TSTypeReference[1328,1329]
            typeName: Identifier[1328,1329] name="b"
      right: Identifier[1333,1334] name="c"
  body[111]: ExpressionStatement[1336,1345]
    expression: AssignmentExpression[1336,1344] operator="="
      left: ArrayPattern[1336,1340]
        elements: TSNonNullExpression[1337,1339]
          expression: Identifier[1337,1338] name="a"
      right: Identifier[1343,1344] name="c"
  body[112]: ExpressionStatement[1346,1361]
    expression: AssignmentExpression[1346,1360] operator="="
      left: ArrayPattern[1346,1356]
        elements: TSAsExpression[1348,1354]
          expression: Identifier[1348,1349] name="a"
          typeAnnotation: TSTypeReference[1353,1354]
            typeName: Identifier[1353,1354] name="b"
      right: Identifier[1359,1360] name="c"
  body[113]: ExpressionStatement[1362,1375]
    expression: AssignmentExpression[1362,1374] operator="="
      left: ArrayPattern[1362,1370]
        elements: AssignmentPattern[1363,1369]
          left: TSNonNullExpression[1363,1365]
            expression: Identifier[1363,1364] name="a"
          right: Literal[1368,1369] value=1 raw="1"
      right: Identifier[1373,1374] name="c"
  body[114]: ExpressionStatement[1376,1396]
    expression: AssignmentExpression[1377,1394] operator="="
      left: ObjectPattern[1377,1390]
        properties: Property[1379,1388] kind="init"
          key: Identifier[1379,1380] name="a"
          value: TSAsExpression[1382,1388]
            expression: Identifier[1382,1383] name="b"
            typeAnnotation: TSTypeReference[1387,1388]
              typeName: Identifier[1387,1388] name="c"
      right: Identifier[1393,1394] name="d"
  body[115]: ExpressionStatement[1397,1413]
    expression: AssignmentExpression[1398,1411] operator="="
      left: ObjectPattern[1398,1407]
        properties: Property[1400,1405] kind="init"
          key: Identifier[1400,1401] name="a"
          value: TSNonNullExpression[1403,1405]
            expression: Identifier[1403,1404] name="b"
      right: Identifier[1410,1411] name="d"
  body[116]: ExpressionStatement[1414,1436]
    expression: AssignmentExpression[1415,1434] operator="="
      left: ObjectPattern[1415,1430]
        properties: Property[1417,1428] kind="init"
          key: Identifier[1417,1418] name="a"
          value: TSAsExpression[1421,1427]
            expression: Identifier[1421,1422] name="b"
            typeAnnotation: TSTypeReference[1426,1427]
              typeName: Identifier[1426,1427] name="c"
      right: Identifier[1433,1434] name="d"
  body[117]: ExpressionStatement[1437,1457]
    expression: AssignmentExpression[1438,1455] operator="="
      left: ObjectPattern[1438,1451]
        properties: Property[1440,1449] kind="init"
          key: Identifier[1440,1441] name="a"
          value: AssignmentPattern[1443,1449]
            left: TSNonNullExpression[1443,1445]
              expression: Identifier[1443,1444] name="b"
            right: Literal[1448,1449] value=1 raw="1"
      right: Identifier[1454,1455] name="d"
  body[118]: ForOfStatement[1458,1478]
    left: TSAsExpression[1463,1469]
      expression: Identifier[1463,1464] name="a"
      typeAnnotation: TSTypeReference[1468,1469]
        typeName: Identifier[1468,1469] name="b"
    right: Identifier[1473,1474] name="c"
    body: BlockStatement[1476,1478]
  body[119]: ForOfStatement[1479,1501]
    left: TSAsExpression[1485,1491]
      expression: Identifier[1485,1486] name="a"
      typeAnnotation: TSTypeReference[1490,1491]
        typeName: Identifier[1490,1491] name="b"
    right: Identifier[1496,1497] name="c"
    body: BlockStatement[1499,1501]
  body[120]: ForInStatement[1502,1524]
    left: TSAsExpression[1508,1514]
      expression: Identifier[1508,1509] name="a"
      typeAnnotation: TSTypeReference[1513,1514]
        typeName: Identifier[1513,1514] name="b"
    right: Identifier[1519,1520] name="c"
    body: BlockStatement[1522,1524]
  body[121]: ForOfStatement[1525,1541]
    left: TSNonNullExpression[1530,1532]
      expression: Identifier[1530,1531] name="a"
    right: Identifier[1536,1537] name="b"
    body: BlockStatement[1539,1541]
  body[122]: ExpressionStatement[1542,1554]
    expression: UnaryExpression[1542,1553] prefix operator="delete"
      argument: MemberExpression[1549,1553]
        object: TSNonNullExpression[1549,1551]
          expression: Identifier[1549,1550] name="a"
        property: Identifier[1552,1553] name="b"
  body[123]: ExpressionStatement[1555,1573]
    expression: UnaryExpression[1555,1572] prefix operator="delete"
      argument: MemberExpression[1562,1572]
        object: TSAsExpression[1563,1569]
          expression: Identifier[1563,1564] name="a"
          typeAnnotation: TSTypeReference[1568,1569]
            typeName: Identifier[1568,1569] name="b"
        property: Identifier[1571,1572] name="c"
  body[124]: ExpressionStatement[1574,1586]
    expression: TSAsExpression[1574,1585]
      expression: UnaryExpression[1574,1580] prefix operator="void"
        argument: Identifier[1579,1580] name="a"
      typeAnnotation: TSTypeReference[1584,1585]
        typeName: Identifier[1584,1585] name="b"
  body[125]: ExpressionStatement[1587,1597]
    expression: BinaryExpression[1587,1596] operator=">"
      left: BinaryExpression[1587,1592] operator="<"
        left: Identifier[1587,1588] name="a"
        right: Identifier[1591,1592] name="b"
      right: Identifier[1595,1596] name="c"
  body[126]: ExpressionStatement[1598,1606]
    expression: CallExpression[1598,1605]
      callee: Identifier[1598,1599] name="a"
      typeArguments: TSTypeParameterInstantiation[1599,1602]
        params: TSTypeReference[1600,1601]
          typeName: Identifier[1600,1601] name="b"
      arguments: Identifier[1603,1604] name="c"
  body[127]: ExpressionStatement[1607,1618]
    expression: CallExpression[1607,1617]
      callee: Identifier[1607,1608] name="a"
      typeArguments: TSTypeParameterInstantiation[1608,1614]
        params[0]: TSTypeReference[1609,1610]
          typeName: Identifier[1609,1610] name="b"
        params[1]: TSTypeReference[1612,1613]
          typeName: Identifier[1612,1613] name="c"
      arguments: Identifier[1615,1616] name="d"
  body[128]: ExpressionStatement[1619,1624]
    expression: TSInstantiationExpression[1619,1623]
      expression: Identifier[1619,1620] name="a"
      typeArguments: TSTypeParameterInstantiation[1620,1623]
        params: TSTypeReference[1621,1622]
          typeName: Identifier[1621,1622] name="b"
  body[129]: ExpressionStatement[1625,1634]
    expression: ChainExpression[1625,1633]
      expression: CallExpression[1625,1633] optional
        callee: TSInstantiationExpression[1625,1629]
          expression: Identifier[1625,1626] name="a"
          typeArguments: TSTypeParameterInstantiation[1626,1629]
            params: TSTypeReference[1627,1628]
              typeName: Identifier[1627,1628] name="b"
  body[130]: ExpressionStatement[1635,1645]
    expression: ChainExpression[1635,1644]
      expression: CallExpression[1635,1644] optional
        callee: Identifier[1635,1636] name="a"
        typeArguments: TSTypeParameterInstantiation[1638,1641]
          params: TSTypeReference[1639,1640]
            typeName: Identifier[1639,1640] name="b"
        arguments: Identifier[1642,1643] name="c"
  body[131]: ExpressionStatement[1646,1657]
    expression: ChainExpression[1646,1656]
      expression: CallExpression[1646,1656]
        callee: MemberExpression[1646,1650] optional
          object: Identifier[1646,1647] name="a"
          property: Identifier[1649,1650] name="b"
        typeArguments: TSTypeParameterInstantiation[1650,1653]
          params: TSTypeReference[1651,1652]
            typeName: Identifier[1651,1652] name="c"
        arguments: Identifier[1654,1655] name="d"
  body[132]: ExpressionStatement[1658,1671]
    expression: ChainExpression[1658,1670]
      expression: CallExpression[1658,1670]
        callee: MemberExpression[1658,1664] computed optional
          object: Identifier[1658,1659] name="a"
          property: Identifier[1662,1663] name="b"
        typeArguments: TSTypeParameterInstantiation[1664,1667]
          params: TSTypeReference[1665,1666]
            typeName: Identifier[1665,1666] name="c"
        arguments: Identifier[1668,1669] name="d"
  body[133]: ExpressionStatement[1672,1682]
    expression: CallExpression[1672,1681]
      callee: MemberExpression[1672,1675]
        object: Identifier[1672,1673] name="a"
        property: Identifier[1674,1675] name="b"
      typeArguments: TSTypeParameterInstantiation[1675,1678]
        params: TSTypeReference[1676,1677]
          typeName: Identifier[1676,1677] name="c"
      arguments: Identifier[1679,1680] name="d"
  body[134]: ExpressionStatement[1683,1690]
    expression: TSInstantiationExpression[1683,1689]
      expression: MemberExpression[1683,1686]
        object: Identifier[1683,1684] name="a"
        property: Identifier[1685,1686] name="b"
      typeArguments: TSTypeParameterInstantiation[1686,1689]
        params: TSTypeReference[1687,1688]
          typeName: Identifier[1687,1688] name="c"
  body[135]: ExpressionStatement[1691,1699]
    expression: TaggedTemplateExpression[1691,1698]
      tag: Identifier[1691,1692] name="a"
      typeArguments: TSTypeParameterInstantiation[1692,1695]
        params: TSTypeReference[1693,1694]
          typeName: Identifier[1693,1694] name="b"
      quasi: TemplateLiteral[1695,1698]
        quasis: TemplateElement[1696,1697] value={"raw":"c","cooked":"c"} tail
  body[136]: ExpressionStatement[1700,1710]
    expression: TaggedTemplateExpression[1700,1709]
      tag: MemberExpression[1700,1703]
        object: Identifier[1700,1701] name="a"
        property: Identifier[1702,1703] name="b"
      typeArguments: TSTypeParameterInstantiation[1703,1706]
        params: TSTypeReference[1704,1705]
          typeName: Identifier[1704,1705] name="c"
      quasi: TemplateLiteral[1706,1709]
        quasis: TemplateElement[1707,1708] value={"raw":"d","cooked":"d"} tail
  body[137]: ExpressionStatement[1711,1720]
    expression: NewExpression[1711,1719]
      callee: Identifier[1715,1716] name="a"
      typeArguments: TSTypeParameterInstantiation[1716,1719]
        params: TSTypeReference[1717,1718]
          typeName: Identifier[1717,1718] name="b"
  body[138]: ExpressionStatement[1721,1732]
    expression: NewExpression[1721,1731]
      callee: Identifier[1725,1726] name="a"
      typeArguments: TSTypeParameterInstantiation[1726,1729]
        params: TSTypeReference[1727,1728]
          typeName: Identifier[1727,1728] name="b"
  body[139]: ExpressionStatement[1733,1747]
    expression: NewExpression[1733,1746]
      callee: MemberExpression[1737,1740]
        object: Identifier[1737,1738] name="a"
        property: Identifier[1739,1740] name="b"
      typeArguments: TSTypeParameterInstantiation[1740,1743]
        params: TSTypeReference[1741,1742]
          typeName: Identifier[1741,1742] name="c"
      arguments: Identifier[1744,1745] name="d"
  body[140]: ExpressionStatement[1748,1765]
    expression: NewExpression[1748,1764]
      callee: Identifier[1752,1753] name="a"
      typeArguments: TSTypeParameterInstantiation[1753,1762]
        params[0]: TSTypeReference[1754,1755]
          typeName: Identifier[1754,1755] name="b"
        params[1]: TSTypeReference[1757,1761]
          typeName: Identifier[1757,1758] name="c"
          typeArguments: TSTypeParameterInstantiation[1758,1761]
            params: TSTypeReference[1759,1760]
              typeName: Identifier[1759,1760] name="d"
  body[141]: ExpressionStatement[1766,1779]
    expression: NewExpression[1766,1778]
      callee: TSInstantiationExpression[1771,1775]
        expression: Identifier[1771,1772] name="a"
        typeArguments: TSTypeParameterInstantiation[1772,1775]
          params: TSTypeReference[1773,1774]
            typeName: Identifier[1773,1774] name="b"
  body[142]: ExpressionStatement[1780,1794]
    expression: CallExpression[1780,1793]
      callee: CallExpression[1780,1787]
        callee: Identifier[1780,1781] name="a"
        typeArguments: TSTypeParameterInstantiation[1781,1784]
          params: TSTypeReference[1782,1783]
            typeName: Identifier[1782,1783] name="b"
        arguments: Identifier[1785,1786] name="c"
      typeArguments: TSTypeParameterInstantiation[1787,1790]
        params: TSTypeReference[1788,1789]
          typeName: Identifier[1788,1789] name="d"
      arguments: Identifier[1791,1792] name="e"
  body[143]: ExpressionStatement[1795,1806]
    expression: CallExpression[1795,1805]
      callee: Identifier[1795,1796] name="a"
      typeArguments: TSTypeParameterInstantiation[1796,1802]
        params: TSTypeReference[1797,1801]
          typeName: Identifier[1797,1798] name="b"
          typeArguments: TSTypeParameterInstantiation[1798,1801]
            params: TSTypeReference[1799,1800]
              typeName: Identifier[1799,1800] name="c"
      arguments: Identifier[1803,1804] name="d"
  body[144]: ExpressionStatement[1807,1821]
    expression: CallExpression[1807,1820]
      callee: Identifier[1807,1808] name="a"
      typeArguments: TSTypeParameterInstantiation[1808,1817]
        params: TSTypeReference[1809,1816]
          typeName: Identifier[1809,1810] name="b"
          typeArguments: TSTypeParameterInstantiation[1810,1816]
            params: TSTypeReference[1811,1815]
              typeName: Identifier[1811,1812] name="c"
              typeArguments: TSTypeParameterInstantiation[1812,1815]
                params: TSTypeReference[1813,1814]
                  typeName: Identifier[1813,1814] name="d"
      arguments: Identifier[1818,1819] name="e"
  body[145]: ExpressionStatement[1822,1830]
    expression: TSInstantiationExpression[1822,1829]
      expression: Identifier[1822,1823] name="a"
      typeArguments: TSTypeParameterInstantiation[1823,1829]
        params: TSTypeReference[1824,1828]
          typeName: Identifier[1824,1825] name="b"
          typeArguments: TSTypeParameterInstantiation[1825,1828]
            params: TSTypeReference[1826,1827]
              typeName: Identifier[1826,1827] name="c"
  body[146]: ExpressionStatement[1831,1838]
    expression: BinaryExpression[1831,1837] operator=">="
      left: BinaryExpression[1831,1834] operator="<"
        left: Identifier[1831,1832] name="a"
        right: Identifier[1833,1834] name="b"
      right: Identifier[1836,1837] name="c"
  body[147]: ExpressionStatement[1839,1846]
    expression: BinaryExpression[1839,1845] operator="<"
      left: Identifier[1839,1840] name="a"
      right: BinaryExpression[1841,1845] operator=">>"
        left: Identifier[1841,1842] name="b"
        right: Identifier[1844,1845] name="c"
  body[148]: ExpressionStatement[1847,1860]
    expression: SequenceExpression[1847,1859]
      expressions[0]: BinaryExpression[1847,1852] operator="<"
        left: Identifier[1847,1848] name="a"
        right: Identifier[1851,1852] name="b"
      expressions[1]: BinaryExpression[1854,1859] operator=">"
        left: Identifier[1854,1855] name="c"
        right: Identifier[1858,1859] name="d"
  body[149]: ExpressionStatement[1861,1876]
    expression: CallExpression[1861,1875]
      callee: Identifier[1861,1862] name="a"
      typeArguments: TSTypeParameterInstantiation[1863,1871]
        params[0]: TSTypeReference[1865,1866]
          typeName: Identifier[1865,1866] name="b"
        params[1]: TSTypeReference[1868,1869]
          typeName: Identifier[1868,1869] name="c"
      arguments: Identifier[1873,1874] name="d"
  body[150]: ExpressionStatement[1877,1893]
    expression: CallExpression[1877,1892]
      callee: Identifier[1877,1878] name="f"
      arguments[0]: BinaryExpression[1879,1884] operator="<"
        left: Identifier[1879,1880] name="a"
        right: Identifier[1883,1884] name="b"
      arguments[1]: BinaryExpression[1886,1891] operator=">"
        left: Identifier[1886,1887] name="c"
        right: Identifier[1890,1891] name="d"
  body[151]: ExpressionStatement[1894,1912]
    expression: CallExpression[1894,1911]
      callee: Identifier[1894,1895] name="f"
      arguments: CallExpression[1896,1910]
        callee: Identifier[1896,1897] name="a"
        typeArguments: TSTypeParameterInstantiation[1898,1906]
          params[0]: TSTypeReference[1900,1901]
            typeName: Identifier[1900,1901] name="b"
          params[1]: TSTypeReference[1903,1904]
            typeName: Identifier[1903,1904] name="c"
        arguments: Identifier[1908,1909] name="d"
  body[152]: ExpressionStatement[1913,1924]
    expression: CallExpression[1913,1923]
      callee: Identifier[1913,1914] name="f"
      arguments[0]: TSInstantiationExpression[1915,1919]
        expression: Identifier[1915,1916] name="a"
        typeArguments: TSTypeParameterInstantiation[1916,1919]
          params: TSTypeReference[1917,1918]
            typeName: Identifier[1917,1918] name="b"
      arguments[1]: Identifier[1921,1922] name="c"
  body[153]: ExpressionStatement[1925,1938]
    expression: ArrayExpression[1925,1937]
      elements[0]: TSInstantiationExpression[1926,1930]
        expression: Identifier[1926,1927] name="a"
        typeArguments: TSTypeParameterInstantiation[1927,1930]
          params: TSTypeReference[1928,1929]
            typeName: Identifier[1928,1929] name="b"
      elements[1]: TSInstantiationExpression[1932,1936]
        expression: Identifier[1932,1933] name="c"
        typeArguments: TSTypeParameterInstantiation[1933,1936]
          params: TSTypeReference[1934,1935]
            typeName: Identifier[1934,1935] name="d"
  body[154]: ExpressionStatement[1939,1943]
    expression: TSInstantiationExpression[1939,1943]
      expression: Identifier[1939,1940] name="a"
      typeArguments: TSTypeParameterInstantiation[1940,1943]
        params: TSTypeReference[1941,1942]
          typeName: Identifier[1941,1942] name="b"
  body[155]: ExpressionStatement[1944,1946]
    expression: Identifier[1944,1945] name="c"
  body[156]: ExpressionStatement[1947,1956]
    expression: CallExpression[1947,1955]
      callee: Identifier[1947,1948] name="a"
      typeArguments: TSTypeParameterInstantiation[1948,1951]
        params: TSTypeReference[1949,1950]
          typeName: Identifier[1949,1950] name="b"
      arguments: Identifier[1953,1954] name="c"
  body[157]: ExpressionStatement[1957,1970]
    expression: ConditionalExpression[1957,1969]
      test: TSInstantiationExpression[1957,1961]
        expression: Identifier[1957,1958] name="a"
        typeArguments: TSTypeParameterInstantiation[1958,1961]
          params: TSTypeReference[1959,1960]
            typeName: Identifier[1959,1960] name="b"
      consequent: Identifier[1964,1965] name="c"
      alternate: Identifier[1968,1969] name="d"
  body[158]: ExpressionStatement[1971,1981]
    expression: LogicalExpression[1971,1980] operator="||"
      left: TSInstantiationExpression[1971,1975]
        expression: Identifier[1971,1972] name="a"
        typeArguments: TSTypeParameterInstantiation[1972,1975]
          params: TSTypeReference[1973,1974]
            typeName: Identifier[1973,1974] name="b"
      right: Identifier[1979,1980] name="c"
  body[159]: ExpressionStatement[1982,1992]
    expression: LogicalExpression[1982,1991] operator="&&"
      left: TSInstantiationExpression[1982,1986]
        expression: Identifier[1982,1983] name="a"
        typeArguments: TSTypeParameterInstantiation[1983,1986]
          params: TSTypeReference[1984,1985]
            typeName: Identifier[1984,1985] name="b"
      right: Identifier[1990,1991] name="c"
  body[160]: ExpressionStatement[1993,2003]
    expression: TSAsExpression[1993,2002]
      expression: TSInstantiationExpression[1993,1997]
        expression: Identifier[1993,1994] name="a"
        typeArguments: TSTypeParameterInstantiation[1994,1997]
          params: TSTypeReference[1995,1996]
            typeName: Identifier[1995,1996] name="b"
      typeAnnotation: TSTypeReference[2001,2002]
        typeName: Identifier[2001,2002] name="c"
  body[161]: ExpressionStatement[2004,2014]
    expression: BinaryExpression[2004,2013] operator="=="
      left: TSInstantiationExpression[2004,2008]
        expression: Identifier[2004,2005] name="a"
        typeArguments: TSTypeParameterInstantiation[2005,2008]
          params: TSTypeReference[2006,2007]
            typeName: Identifier[2006,2007] name="b"
      right: Identifier[2012,2013] name="c"
  body[162]: ExpressionStatement[2015,2024]
    expression: BinaryExpression[2015,2023] operator=">"
      left: BinaryExpression[2015,2018] operator="<"
        left: Identifier[2015,2016] name="a"
        right: Identifier[2017,2018] name="b"
      right: UnaryExpression[2020,2023] prefix operator="+"
        argument: Identifier[2022,2023] name="c"
  body[163]: ExpressionStatement[2025,2034]
    expression: BinaryExpression[2025,2033] operator=">"
      left: BinaryExpression[2025,2028] operator="<"
        left: Identifier[2025,2026] name="a"
        right: Identifier[2027,2028] name="b"
      right: UnaryExpression[2030,2033] prefix operator="-"
        argument: Identifier[2032,2033] name="c"
  body[164]: ExpressionStatement[2035,2043]
    expression: BinaryExpression[2035,2042] operator=">"
      left: BinaryExpression[2035,2038] operator="<"
        left: Identifier[2035,2036] name="a"
        right: Identifier[2037,2038] name="b"
      right: UnaryExpression[2040,2042] prefix operator="!"
        argument: Identifier[2041,2042] name="c"
  body[165]: ExpressionStatement[2044,2054]
    expression: BinaryExpression[2044,2053] operator="in"
      left: TSInstantiationExpression[2044,2048]
        expression: Identifier[2044,2045] name="a"
        typeArguments: TSTypeParameterInstantiation[2045,2048]
          params: TSTypeReference[2046,2047]
            typeName: Identifier[2046,2047] name="b"
      right: Identifier[2052,2053] name="c"
  body[166]: ExpressionStatement[2055,2073]
    expression: BinaryExpression[2055,2072] operator="instanceof"
      left: TSInstantiationExpression[2055,2059]
        expression: Identifier[2055,2056] name="a"
        typeArguments: TSTypeParameterInstantiation[2056,2059]
          params: TSTypeReference[2057,2058]
            typeName: Identifier[2057,2058] name="b"
      right: Identifier[2071,2072] name="c"
  body[167]: ExpressionStatement[2074,2083]
    expression: BinaryExpression[2074,2082] operator=">"
      left: BinaryExpression[2074,2077] operator="<"
        left: Identifier[2074,2075] name="a"
        right: Identifier[2076,2077] name="b"
      right: ArrayExpression[2079,2082]
        elements: Identifier[2080,2081] name="c"
  body[168]: ExpressionStatement[2084,2098]
    expression: CallExpression[2084,2097]
      callee: Identifier[2084,2085] name="a"
      typeArguments: TSTypeParameterInstantiation[2085,2094]
        params: TSFunctionType[2086,2093]
          returnType: TSTypeAnnotation[2089,2093]
            typeAnnotation: TSTypeReference[2092,2093]
              typeName: Identifier[2092,2093] name="b"
      arguments: Identifier[2095,2096] name="c"
  body[169]: ExpressionStatement[2099,2114]
    expression: CallExpression[2099,2113]
      callee: Identifier[2099,2100] name="a"
      typeArguments: TSTypeParameterInstantiation[2100,2110]
        params: TSTypeLiteral[2101,2109]
          members: TSPropertySignature[2103,2107]
            key: Identifier[2103,2104] name="b"
            typeAnnotation: TSTypeAnnotation[2104,2107]
              typeAnnotation: TSTypeReference[2106,2107]
                typeName: Identifier[2106,2107] name="c"
      arguments: Identifier[2111,2112] name="d"
  body[170]: ExpressionStatement[2115,2125]
    expression: CallExpression[2115,2124]
      callee: Identifier[2115,2116] name="a"
      typeArguments: TSTypeParameterInstantiation[2116,2121]
        params: TSLiteralType[2117,2120]
          literal: Literal[2117,2120] value="b" raw="\"b\""
      arguments: Identifier[2122,2123] name="c"
  body[171]: ExpressionStatement[2126,2135]
    expression: CallExpression[2126,2134]
      callee: Identifier[2126,2127] name="a"
      typeArguments: TSTypeParameterInstantiation[2127,2131]
        params: TSLiteralType[2128,2130]
          literal: UnaryExpression[2128,2130] prefix operator="-"
            argument: Literal[2129,2130] value=1 raw="1"
      arguments: Identifier[2132,2133] name="b"
  body[172]: ExpressionStatement[2136,2151]
    expression: CallExpression[2136,2150]
      callee: Identifier[2136,2137] name="a"
      typeArguments: TSTypeParameterInstantiation[2137,2147]
        params: TSTypeQuery[2138,2146]
          exprName: Identifier[2145,2146] name="b"
      arguments: Identifier[2148,2149] name="c"
  body[173]: ExpressionStatement[2152,2164]
    expression: CallExpression[2152,2163]
      callee: Identifier[2152,2153] name="a"
      typeArguments: TSTypeParameterInstantiation[2153,2160]
        params: TSUnionType[2154,2159]
          types[0]: TSTypeReference[2154,2155]
            typeName: Identifier[2154,2155] name="b"
          types[1]: TSTypeReference[2158,2159]
            typeName: Identifier[2158,2159] name="c"
      arguments: Identifier[2161,2162] name="d"
  body[174]: ExpressionStatement[2165,2175]
    expression: CallExpression[2165,2174]
      callee: Identifier[2165,2166] name="a"
      typeArguments: TSTypeParameterInstantiation[2166,2171]
        params: TSArrayType[2167,2170]
          elementType: TSTypeReference[2167,2168]
            typeName: Identifier[2167,2168] name="b"
      arguments: Identifier[2172,2173] name="c"
  body[175]: ExpressionStatement[2176,2186]
    expression: CallExpression[2176,2185]
      callee: Identifier[2176,2177] name="a"
      typeArguments: TSTypeParameterInstantiation[2177,2182]
        params: TSTypeReference[2179,2180]
          typeName: Identifier[2179,2180] name="b"
      arguments: Identifier[2183,2184] name="c"
  body[176]: ExpressionStatement[2187,2198]
    expression: CallExpression[2187,2197]
      callee: Identifier[2187,2188] name="a"
      typeArguments: TSTypeParameterInstantiation[2188,2194]
        params: TSThisType[2189,2193]
      arguments: Identifier[2195,2196] name="b"
  body[177]: ExpressionStatement[2199,2212]
    expression: CallExpression[2199,2211]
      callee: Identifier[2199,2205] name="super1"
      typeArguments: TSTypeParameterInstantiation[2205,2208]
        params: TSTypeReference[2206,2207]
          typeName: Identifier[2206,2207] name="a"
      arguments: Identifier[2209,2210] name="b"
  body[178]: ExpressionStatement[2213,2230]
    expression: TSAsExpression[2213,2229]
      expression: ImportExpression[2213,2224]
        source: Literal[2220,2223] value="a" raw="\"a\""
      typeAnnotation: TSTypeReference[2228,2229]
        typeName: Identifier[2228,2229] name="b"
  body[179]: ExpressionStatement[2231,2248]
    expression: TSAsExpression[2231,2247]
      expression: MetaProperty[2231,2242]
        meta: Identifier[2231,2237] name="import"
        property: Identifier[2238,2242] name="meta"
      typeAnnotation: TSTypeReference[2246,2247]
        typeName: Identifier[2246,2247] name="a"
  body[180]: ExpressionStatement[2249,2259]
    expression: TSAsExpression[2249,2258]
      expression: ThisExpression[2249,2253]
      typeAnnotation: TSTypeReference[2257,2258]
        typeName: Identifier[2257,2258] name="a"
  body[181]: ExpressionStatement[2260,2268]
    expression: MemberExpression[2260,2267]
      object: TSNonNullExpression[2260,2265]
        expression: ThisExpression[2260,2264]
      property: Identifier[2266,2267] name="a"
  body[182]: ExpressionStatement[2269,2283]
    expression: MemberExpression[2269,2282]
      object: TSAsExpression[2270,2279]
        expression: ThisExpression[2270,2274]
        typeAnnotation: TSTypeReference[2278,2279]
          typeName: Identifier[2278,2279] name="a"
      property: Identifier[2281,2282] name="b"
  body[183]: ExpressionStatement[2284,2290]
    expression: TSNonNullExpression[2284,2289]
      expression: Literal[2284,2288] raw="null"
  body[184]: ExpressionStatement[2291,2313]
    expression: TSAsExpression[2291,2312]
      expression: TSAsExpression[2291,2307]
        expression: Identifier[2291,2300] name="undefined"
        typeAnnotation: TSAnyKeyword[2304,2307]
      typeAnnotation: TSTypeReference[2311,2312]
        typeName: Identifier[2311,2312] name="a"
  body[185]: ExpressionStatement[2314,2336]
    expression: TSAsExpression[2315,2334]
      expression: FunctionExpression[2315,2329]
        body: BlockStatement[2327,2329]
      typeAnnotation: TSTypeReference[2333,2334]
        typeName: Identifier[2333,2334] name="a"
  body[186]: ExpressionStatement[2337,2353]
    expression: TSAsExpression[2338,2351]
      expression: ClassExpression[2338,2346]
        body: ClassBody[2344,2346]
      typeAnnotation: TSTypeReference[2350,2351]
        typeName: Identifier[2350,2351] name="a"
  body[187]: ExpressionStatement[2354,2370]
    expression: TSAsExpression[2354,2369]
      expression: ArrowFunctionExpression[2355,2363]
        body: BlockStatement[2361,2363]
      typeAnnotation: TSTypeReference[2368,2369]
        typeName: Identifier[2368,2369] name="a"
  body[188]: ExpressionStatement[2371,2384]
    expression: ArrowFunctionExpression[2371,2383] expression
      body: TSAsExpression[2377,2383]
        expression: Identifier[2377,2378] name="a"
        typeAnnotation: TSTypeReference[2382,2383]
          typeName: Identifier[2382,2383] name="b"
  body[189]: ExpressionStatement[2385,2401]
    expression: ArrowFunctionExpression[2385,2400] expression
      body: TSAsExpression[2391,2400]
        expression: ObjectExpression[2392,2394]
        typeAnnotation: TSTypeReference[2399,2400]
          typeName: Identifier[2399,2400] name="a"
  body[190]: ExpressionStatement[2402,2427]
    expression: ArrowFunctionExpression[2402,2426] expression async
      body: TSAsExpression[2414,2426]
        expression: AwaitExpression[2414,2421]
          argument: Identifier[2420,2421] name="a"
        typeAnnotation: TSTypeReference[2425,2426]
          typeName: Identifier[2425,2426] name="b"
  body[191]: ExpressionStatement[2428,2439]
    expression: AssignmentExpression[2428,2438] operator="="
      left: Identifier[2428,2429] name="a"
      right: TSAsExpression[2432,2438]
        expression: Identifier[2432,2433] name="b"
        typeAnnotation: TSTypeReference[2437,2438]
          typeName: Identifier[2437,2438] name="c"
  body[192]: ExpressionStatement[2440,2447]
    expression: AssignmentExpression[2440,2446] operator="="
      left: Identifier[2440,2441] name="a"
      right: TSNonNullExpression[2444,2446]
        expression: Identifier[2444,2445] name="b"
  body[193]: VariableDeclaration[2448,2471] kind="let"
    declarations[0]: VariableDeclarator[2452,2462]
      id: Identifier[2452,2453] name="a"
      init: TSAsExpression[2456,2462]
        expression: Identifier[2456,2457] name="b"
        typeAnnotation: TSTypeReference[2461,2462]
          typeName: Identifier[2461,2462] name="c"
    declarations[1]: VariableDeclarator[2464,2470]
      id: Identifier[2464,2465] name="d"
      init: TSNonNullExpression[2468,2470]
        expression: Identifier[2468,2469] name="e"
  body[194]: BlockStatement[2472,2499]
    body: VariableDeclaration[2475,2497] kind="let"
      declarations: VariableDeclarator[2479,2496]
        id: Identifier[2479,2480] name="a"
        init: TSSatisfiesExpression[2483,2496]
          expression: Identifier[2483,2484] name="b"
          typeAnnotation: TSTypeReference[2495,2496]
            typeName: Identifier[2495,2496] name="c"
  body[195]: ExpressionStatement[2500,2512]
    expression: TSAsExpression[2500,2511]
      expression: Identifier[2500,2506] name="yield1"
      typeAnnotation: TSTypeReference[2510,2511]
        typeName: Identifier[2510,2511] name="a"
  body[196]: ExpressionStatement[2513,2522]
    expression: Identifier[2514,2520] name="yield1"
  body[197]: ExpressionStatement[2523,2540]
    expression: SequenceExpression[2524,2538]
      expressions[0]: TSAsExpression[2524,2530]
        expression: Identifier[2524,2525] name="a"
        typeAnnotation: TSTypeReference[2529,2530]
          typeName: Identifier[2529,2530] name="b"
      expressions[1]: TSAsExpression[2532,2538]
        expression: Identifier[2532,2533] name="c"
        typeAnnotation: TSTypeReference[2537,2538]
          typeName: Identifier[2537,2538] name="d"
  body[198]: ExpressionStatement[2541,2552]
    expression: TSAsExpression[2543,2549]
      expression: Identifier[2543,2544] name="a"
      typeAnnotation: TSTypeReference[2548,2549]
        typeName: Identifier[2548,2549] name="b"
  body[199]: ExpressionStatement[2553,2564]
    expression: TSAsExpression[2554,2562]
      expression: Identifier[2555,2556] name="a"
      typeAnnotation: TSTypeReference[2561,2562]
        typeName: Identifier[2561,2562] name="b"
  body[200]: ExpressionStatement[2565,2574]
    expression: TSAsExpression[2565,2573]
      expression: Identifier[2566,2567] name="a"
      typeAnnotation: TSTypeReference[2572,2573]
        typeName: Identifier[2572,2573] name="b"
  body[201]: ExpressionStatement[2575,2587]
    expression: TSAsExpression[2575,2586]
      expression: SequenceExpression[2576,2580]
        expressions[0]: Identifier[2576,2577] name="a"
        expressions[1]: Identifier[2579,2580] name="b"
      typeAnnotation: TSTypeReference[2585,2586]
        typeName: Identifier[2585,2586] name="c"
  body[202]: ExpressionStatement[2588,2604]
    expression: TSSatisfiesExpression[2588,2603]
      expression: Identifier[2589,2590] name="a"
      typeAnnotation: TSTypeReference[2602,2603]
        typeName: Identifier[2602,2603] name="b"
  body[203]: IfStatement[2605,2619]
    test: TSAsExpression[2609,2615]
      expression: Identifier[2609,2610] name="a"
      typeAnnotation: TSTypeReference[2614,2615]
        typeName: Identifier[2614,2615] name="b"
    consequent: BlockStatement[2617,2619]
  body[204]: IfStatement[2620,2630]
    test: TSNonNullExpression[2624,2626]
      expression: Identifier[2624,2625] name="a"
    consequent: BlockStatement[2628,2630]
  body[205]: WhileStatement[2631,2648]
    test: TSAsExpression[2638,2644]
      expression: Identifier[2638,2639] name="a"
      typeAnnotation: TSTypeReference[2643,2644]
        typeName: Identifier[2643,2644] name="b"
    body: BlockStatement[2646,2648]
  body[206]: SwitchStatement[2649,2681]
    discriminant: TSAsExpression[2657,2663]
      expression: Identifier[2657,2658] name="a"
      typeAnnotation: TSTypeReference[2662,2663]
        typeName: Identifier[2662,2663] name="b"
    cases: SwitchCase[2667,2679]
      test: TSAsExpression[2672,2678]
        expression: Identifier[2672,2673] name="c"
        typeAnnotation: TSTypeReference[2677,2678]
          typeName: Identifier[2677,2678] name="d"
  body[207]: ThrowStatement[2682,2695]
    argument: TSAsExpression[2688,2694]
      expression: Identifier[2688,2689] name="a"
      typeAnnotation: TSTypeReference[2693,2694]
        typeName: Identifier[2693,2694] name="b"
  body[208]: ExpressionStatement[2696,2705]
    expression: TSNonNullExpression[2696,2704]
      expression: Identifier[2696,2703] name="return1"
  body[209]: ExpressionStatement[2706,2712]
    expression: TSAsExpression[2706,2712]
      expression: Identifier[2706,2707] name="a"
      typeAnnotation: TSTypeReference[2711,2712]
        typeName: Identifier[2711,2712] name="b"
  body[210]: ExpressionStatement[2713,2715]
    expression: Identifier[2713,2714] name="c"
  body[211]: ExpressionStatement[2716,2724]
    expression: TSAsExpression[2716,2724]
      expression: Identifier[2716,2717] name="a"
      typeAnnotation: TSTypeReference[2722,2723]
        typeName: Identifier[2722,2723] name="b"
  body[212]: ExpressionStatement[2725,2727]
    expression: Identifier[2725,2726] name="c"
  body[213]: ExpressionStatement[2728,2735]
    expression: TSAsExpression[2728,2734]
      expression: Identifier[2728,2729] name="a"
      typeAnnotation: TSTypeReference[2733,2734]
        typeName: Identifier[2733,2734] name="b"
  body[214]: ExpressionStatement[2735,2739]
    expression: Literal[2735,2738] raw="/c/"
  body[215]: ExpressionStatement[2740,2752]
    expression: BinaryExpression[2740,2751] operator="/"
      left: BinaryExpression[2740,2749] operator="/"
        left: TSAsExpression[2740,2746]
          expression: Identifier[2740,2741] name="a"
          typeAnnotation: TSTypeReference[2745,2746]
            typeName: Identifier[2745,2746] name="b"
        right: Identifier[2748,2749] name="c"
      right: Identifier[2750,2751] name="g"
  body[216]: ExpressionStatement[2753,2760]
    expression: BinaryExpression[2753,2759] operator="/"
      left: BinaryExpression[2753,2757] operator="/"
        left: TSNonNullExpression[2753,2755]
          expression: Identifier[2753,2754] name="a"
        right: Identifier[2756,2757] name="b"
      right: Identifier[2758,2759] name="c"
  body[217]: ExpressionStatement[2761,2768]
    expression: BinaryExpression[2761,2767] operator="/"
      left: TSNonNullExpression[2761,2763]
        expression: Identifier[2761,2762] name="a"
      right: Identifier[2766,2767] name="b"
  body[218]: ExpressionStatement[2769,2786]
    expression: BinaryExpression[2769,2785] operator="/"
      left: BinaryExpression[2769,2781] operator="/"
        left: TSAsExpression[2770,2776]
          expression: Identifier[2770,2771] name="a"
          typeAnnotation: TSTypeReference[2775,2776]
            typeName: Identifier[2775,2776] name="b"
        right: Identifier[2780,2781] name="c"
      right: Identifier[2784,2785] name="d"
  body[219]: ExpressionStatement[2787,2798]
    expression: BinaryExpression[2787,2797] operator="/"
      left: TSAsExpression[2787,2793]
        expression: Identifier[2787,2788] name="a"
        typeAnnotation: TSTypeReference[2792,2793]
          typeName: Identifier[2792,2793] name="b"
      right: Identifier[2796,2797] name="c"
  body[220]: ExpressionStatement[2799,2812]
    expression: BinaryExpression[2799,2811] operator="/"
      left: TSAsExpression[2799,2807]
        expression: Identifier[2799,2800] name="a"
        typeAnnotation: TSAnyKeyword[2804,2807]
      right: Literal[2810,2811] value=2 raw="2"
  body[221]: ExpressionStatement[2813,2825]
    expression: BinaryExpression[2813,2824] operator="/"
      left: TSAsExpression[2813,2820]
        expression: Identifier[2813,2814] name="a"
        typeAnnotation: TSTypeLiteral[2818,2820]
      right: Literal[2823,2824] value=2 raw="2"
  body[222]: VariableDeclaration[2826,2840] kind="let"
    declarations: VariableDeclarator[2830,2840]
      id: Identifier[2830,2831] name="x"
      init: TSAsExpression[2834,2840]
        expression: Identifier[2834,2835] name="a"
        typeAnnotation: TSTypeReference[2839,2840]
          typeName: Identifier[2839,2840] name="b"
  body[223]: ExpressionStatement[2841,2845]
    expression: ArrayExpression[2841,2844]
      elements: Identifier[2842,2843] name="c"
  body[224]: BlockStatement[2846,2871]
    body[0]: VariableDeclaration[2849,2863] kind="let"
      declarations: VariableDeclarator[2853,2863]
        id: Identifier[2853,2854] name="x"
        init: TSAsExpression[2857,2863]
          expression: Identifier[2857,2858] name="a"
          typeAnnotation: TSTypeReference[2862,2863]
            typeName: Identifier[2862,2863] name="b"
    body[1]: ExpressionStatement[2865,2869]
      expression: Identifier[2866,2867] name="c"
  body[225]: BlockStatement[2872,2893]
    body: VariableDeclaration[2875,2891] kind="let"
      declarations: VariableDeclarator[2879,2890]
        id: Identifier[2879,2880] name="x"
        init: CallExpression[2883,2890]
          callee: TSNonNullExpression[2883,2885]
            expression: Identifier[2883,2884] name="a"
          arguments: Identifier[2888,2889] name="c"
  body[226]: BlockStatement[2894,2919]
    body[0]: VariableDeclaration[2897,2911] kind="let"
      declarations: VariableDeclarator[2901,2911]
        id: Identifier[2901,2902] name="x"
        init: TSAsExpression[2905,2911]
          expression: Identifier[2905,2906] name="a"
          typeAnnotation: TSTypeReference[2910,2911]
            typeName: Identifier[2910,2911] name="b"
    body[1]: ExpressionStatement[2913,2917]
      expression: TemplateLiteral[2913,2916]
        quasis: TemplateElement[2914,2915] value={"raw":"c","cooked":"c"} tail
  body[227]: BlockStatement[2920,2945]
    body[0]: VariableDeclaration[2923,2937] kind="let"
      declarations: VariableDeclarator[2927,2937]
        id: Identifier[2927,2928] name="x"
        init: TSAsExpression[2931,2937]
          expression: Identifier[2931,2932] name="a"
          typeAnnotation: TSTypeReference[2936,2937]
            typeName: Identifier[2936,2937] name="b"
    body[1]: ExpressionStatement[2939,2943]
      expression: UpdateExpression[2939,2942] prefix operator="++"
        argument: Identifier[2941,2942] name="c"
  body[228]: ExpressionStatement[2946,2956]
    expression: TSAsExpression[2946,2955]
      expression: ChainExpression[2946,2950]
        expression: MemberExpression[2946,2950] optional
          object: Identifier[2946,2947] name="a"
          property: Identifier[2949,2950] name="b"
      typeAnnotation: TSTypeReference[2954,2955]
        typeName: Identifier[2954,2955] name="c"
  body[229]: ExpressionStatement[2957,2963]
    expression: ChainExpression[2957,2962]
      expression: TSNonNullExpression[2957,2962]
        expression: MemberExpression[2957,2961] optional
          object: Identifier[2957,2958] name="a"
          property: Identifier[2960,2961] name="b"
  body[230]: ExpressionStatement[2964,2977]
    expression: ChainExpression[2964,2976]
      expression: MemberExpression[2964,2976]
        object: TSNonNullExpression[2964,2974]
          expression: CallExpression[2964,2973]
            callee: MemberExpression[2964,2968] optional
              object: Identifier[2964,2965] name="a"
              property: Identifier[2967,2968] name="b"
            typeArguments: TSTypeParameterInstantiation[2968,2971]
              params: TSTypeReference[2969,2970]
                typeName: Identifier[2969,2970] name="c"
        property: Identifier[2975,2976] name="d"
```

## tokenizes: tokens

```
name[0,1] ;[6,7] name[8,9] ;[16,17] name[18,19] ;[28,29] string[30,33|31,32]="a" ;[42,43] [[44,45] num[45,46] ,[46,47] num[48,49] ][49,50] ;[59,60] ([61,62] {[62,63] name[64,65] :[65,66] num[67,68] }[69,70] )[70,71] ;[80,81] name[82,83] ;[93,94] name[95,96] ;[105,106] name[107,108] ;[117,118] name[119,120] ;[127,128] name[129,130] ;[140,141] name[142,143] ;[154,155] ([156,157] name[157,158] )[163,164] .[164,165] name[165,166] ;[166,167] ([168,169] name[169,170] )[175,176] [[176,177] name[177,178] ][178,179] ;[179,180] ([181,182] name[182,183] )[188,189] ([189,190] )[190,191] ;[191,192] new[193,196] ([197,198] name[198,199] )[204,205] ([205,206] )[206,207] ;[207,208] name[209,210] .[210,211] name[211,212] ;[217,218] name[219,220] +/-[221,222] name[223,224] ;[229,230] name[231,232] +/-[238,239] name[240,241] ;[241,242] name[243,244] ==/!=/===/!==[250,253] name[254,255] ;[255,256] name[257,258] ==/!=/===/!==[259,262] name[263,264] ;[269,270] name[271,272] </>/<=/>=[273,274] name[275,276] ;[281,282] name[283,284] </>/<=/>=[290,291] name[292,293] ;[293,294] name[295,296] </>/<=/>=[302,304] name[305,306] ;[306,307] name[308,309] <</>>/>>>[315,317] name[318,319] ;[319,320] name[321,322] <</>>/>>>[328,331] name[332,333] ;[333,334] name[335,336] &&[342,344] name[345,346] ;[346,347] name[348,349] &&[350,352] name[353,354] ;[359,360] name[361,362] ||[363,365] name[366,367] ||[373,375] name[376,377] ;[377,378] name[379,380] ??[381,383] name[384,385] ;[390,391] name[392,393] ??[399,401] name[402,403] ;[403,404] name[405,406] ?[412,413] name[414,415] :[416,417] name[418,419] ;[419,420] name[421,422] ?[423,424] name[425,426] :[432,433] name[434,435] ;[440,441] name[442,443] ?[444,445] name[446,447] :[471,472] name[473,474] ;[474,475] name[476,477] ,[477,478] name[479,480] ,[485,486] name[487,488] ;[488,489] !/~[490,491] name[491,492] ;[497,498] typeof[499,505] name[506,507] ;[512,513] name[514,519] name[520,521] ;[526,527] +/-[528,529] name[529,530] ;[535,536] name[537,538] ++/--[538,540] ;[545,546] name[547,548] **[549,551] name[552,553] ;[558,559] name[560,561] **[567,569] name[570,571] ;[571,572] name[573,574] in[575,577] name[578,579] ;[584,585] name[586,587] in[593,595] name[596,597] ;[597,598] name[599,600] instanceof[601,611] name[612,613] ;[618,619] name[620,621] instanceof[627,637] name[638,639] ;[639,640] name[641,642] ;[654,655] name[656,657] ;[674,675] name[676,677] ;[694,695] name[696,697] ;[710,711] name[712,713] ;[726,727] name[728,729] ;[735,736] name[737,739] ;[745,746] name[747,756] ;[776,777] name[778,779] name[780,782] ([783,784] name[784,785] )[785,786] ;[786,787] name[788,789] name[790,799] ([800,801] name[801,802] )[802,803] ;[803,804] name[805,807] ;[807,808] name[809,818] ;[818,819] name[820,822] =[823,824] num[825,826] ;[826,827] name[828,830] ([830,831] num[831,832] )[832,833] ;[833,834] name[835,837] .[837,838] name[838,839] ;[839,840] name[841,843] [[843,844] num[844,845] ][845,846] ;[846,847] name[848,857] ([857,858] name[858,859] )[859,860] ;[860,861] name[862,863] ([863,864] name[864,865] ,[870,871] name[872,873] )[885,886] ;[886,887] [[888,889] name[889,890] ,[895,896] ...[897,900] name[900,901] ][906,907] ;[907,908] ([909,910] {[910,911] name[912,913] :[913,914] name[915,916] ,[921,922] ...[923,926] name[926,927] ,[932,933] [[934,935] name[935,936] ][941,942] :[942,943] name[944,945] }[946,947] )[947,948] ;[948,949] `[950,951] template[951,951] ${[951,953] name[953,954] }[959,960] template[960,960] `[960,961] ;[961,962] name[963,970] ;[975,976] name[977,983] ;[988,989] name[990,991] ;[992,993] name[994,995] ;[997,998] name[999,1000] .[1001,1002] name[1002,1003] ;[1003,1004] name[1005,1006] .[1007,1008] name[1008,1009] .[1010,1011] name[1011,1012] ;[1013,1014] name[1015,1016] [[1017,1018] num[1018,1019] ][1019,1020] ;[1020,1021] name[1022,1023] ([1024,1025] )[1025,1026] ;[1026,1027] name[1028,1029] ([1030,1031] name[1031,1032] )[1032,1033] ;[1034,1035] name[1036,1037] ?.[1037,1039] name[1039,1040] ;[1041,1042] name[1043,1044] ?.[1044,1046] name[1046,1047] .[1048,1049] name[1049,1050] ;[1050,1051] name[1052,1053] ?.[1053,1055] name[1055,1056] .[1057,1058] name[1058,1059] .[1060,1061] name[1061,1062] ;[1062,1063] ([1064,1065] name[1065,1066] ?.[1066,1068] name[1068,1069] )[1069,1070] .[1071,1072] name[1072,1073] ;[1073,1074] name[1075,1076] ?.[1076,1078] [[1078,1079] name[1079,1080] ][1080,1081] .[1082,1083] name[1083,1084] ;[1084,1085] name[1086,1087] ?.[1087,1089] name[1089,1090] ([1091,1092] )[1092,1093] ;[1093,1094] name[1095,1096] ?.[1096,1098] ([1098,1099] )[1099,1100] .[1101,1102] name[1102,1103] ;[1103,1104] name[1105,1106] ?.[1107,1109] name[1109,1110] ;[1110,1111] name[1112,1113] [[1114,1115] name[1115,1116] ][1116,1117] ?.[1117,1119] name[1119,1120] ;[1121,1122] name[1123,1124] `[1125,1126] template[1126,1127] `[1127,1128] ;[1128,1129] new[1130,1133] name[1134,1135] ([1136,1137] )[1137,1138] ;[1138,1139] new[1140,1143] name[1144,1145] .[1146,1147] name[1147,1148] ([1148,1149] )[1149,1150] ;[1150,1151] name[1152,1153] ;[1159,1160] name[1161,1162] ++/--[1163,1165] ;[1165,1166] ++/--[1167,1169] name[1169,1170] ;[1171,1172] name[1173,1174] +/-[1176,1177] name[1178,1179] ;[1180,1181] name[1182,1183] =[1185,1186] name[1187,1188] ;[1188,1189] name[1190,1191] _=[1193,1195] name[1196,1197] ;[1197,1198] name[1199,1200] ==/!=/===/!==[1200,1202] name[1202,1203] ;[1203,1204] name[1205,1206] ==/!=/===/!==[1206,1209] name[1209,1210] ;[1210,1211] name[1212,1213] ==/!=/===/!==[1215,1217] name[1217,1218] ;[1218,1219] name[1220,1221] ;[1224,1225] name[1226,1227] name[1229,1230] ;[1230,1231] name[1232,1233] !/~[1234,1235] name[1235,1236] ;[1236,1237] ([1238,1239] name[1239,1240] )[1241,1242] =[1243,1244] name[1245,1246] ;[1246,1247] ([1248,1249] name[1249,1250] )[1255,1256] =[1257,1258] name[1259,1260] ;[1260,1261] ([1262,1263] name[1263,1264] )[1276,1277] =[1278,1279] name[1280,1281] ;[1281,1282] ([1283,1284] name[1284,1285] )[1290,1291] _=[1292,1294] name[1295,1296] ;[1296,1297] ([1298,1299] name[1299,1300] )[1305,1306] ++/--[1306,1308] ;[1308,1309] ++/--[1310,1312] ([1312,1313] name[1313,1314] )[1319,1320] ;[1320,1321] [[1322,1323] name[1323,1324] ][1329,1330] =[1331,1332] name[1333,1334] ;[1334,1335] [[1336,1337] name[1337,1338] ][1339,1340] =[1341,1342] name[1343,1344] ;[1344,1345] [[1346,1347] ([1347,1348] name[1348,1349] )[1354,1355] ][1355,1356] =[1357,1358] name[1359,1360] ;[1360,1361] [[1362,1363] name[1363,1364] =[1366,1367] num[1368,1369] ][1369,1370] =[1371,1372] name[1373,1374] ;[1374,1375] ([1376,1377] {[1377,1378] name[1379,1380] :[1380,1381] name[1382,1383] }[1389,1390] =[1391,1392] name[1393,1394] )[1394,1395] ;[1395,1396] ([1397,1398] {[1398,1399] name[1400,1401] :[1401,1402] name[1403,1404] }[1406,1407] =[1408,1409] name[1410,1411] )[1411,1412] ;[1412,1413] ([1414,1415] {[1415,1416] name[1417,1418] :[1418,1419] ([1420,1421] name[1421,1422] )[1427,1428] }[1429,1430] =[1431,1432] name[1433,1434] )[1434,1435] ;[1435,1436] ([1437,1438] {[1438,1439] name[1440,1441] :[1441,1442] name[1443,1444] =[1446,1447] num[1448,1449] }[1450,1451] =[1452,1453] name[1454,1455] )[1455,1456] ;[1456,1457] for[1458,1461] ([1462,1463] name[1463,1464] name[1470,1472] name[1473,1474] )[1474,1475] {[1476,1477] }[1477,1478] for[1479,1482] ([1483,1484] ([1484,1485] name[1485,1486] )[1491,1492] name[1493,1495] name[1496,1497] )[1497,1498] {[1499,1500] }[1500,1501] for[1502,1505] ([1506,1507] ([1507,1508] name[1508,1509] )[1514,1515] in[1516,1518] name[1519,1520] )[1520,1521] {[1522,1523] }[1523,1524] for[1525,1528] ([1529,1530] name[1530,1531] name[1533,1535] name[1536,1537] )[1537,1538] {[1539,1540] }[1540,1541] delete[1542,1548] name[1549,1550] .[1551,1552] name[1552,1553] ;[1553,1554] delete[1555,1561] ([1562,1563] name[1563,1564] )[1569,1570] .[1570,1571] name[1571,1572] ;[1572,1573] void[1574,1578] name[1579,1580] ;[1585,1586] name[1587,1588] </>/<=/>=[1589,1590] name[1591,1592] </>/<=/>=[1593,1594] name[1595,1596] ;[1596,1597] name[1598,1599] ([1602,1603] name[1603,1604] )[1604,1605] ;[1605,1606] name[1607,1608] ([1614,1615] name[1615,1616] )[1616,1617] ;[1617,1618] name[1619,1620] ;[1623,1624] name[1625,1626] ?.[1629,1631] ([1631,1632] )[1632,1633] ;[1633,1634] name[1635,1636] ?.[1636,1638] ([1641,1642] name[1642,1643] )[1643,1644] ;[1644,1645] name[1646,1647] ?.[1647,1649] name[1649,1650] ([1653,1654] name[1654,1655] )[1655,1656] ;[1656,1657] name[1658,1659] ?.[1659,1661] [[1661,1662] name[1662,1663] ][1663,1664] ([1667,1668] name[1668,1669] )[1669,1670] ;[1670,1671] name[1672,1673] .[1673,1674] name[1674,1675] ([1678,1679] name[1679,1680] )[1680,1681] ;[1681,1682] name[1683,1684] .[1684,1685] name[1685,1686] ;[1689,1690] name[1691,1692] `[1695,1696] template[1696,1697] `[1697,1698] ;[1698,1699] name[1700,1701] .[1701,1702] name[1702,1703] `[1706,1707] template[1707,1708] `[1708,1709] ;[1709,1710] new[1711,1714] name[1715,1716] ;[1719,1720] new[1721,1724] name[1725,1726] ([1729,1730] )[1730,1731] ;[1731,1732] new[1733,1736] name[1737,1738] .[1738,1739] name[1739,1740] ([1743,1744] name[1744,1745] )[1745,1746] ;[1746,1747] new[1748,1751] name[1752,1753] ([1762,1763] )[1763,1764] ;[1764,1765] new[1766,1769] ([1770,1771] name[1771,1772] )[1775,1776] ([1776,1777] )[1777,1778] ;[1778,1779] name[1780,1781] ([1784,1785] name[1785,1786] )[1786,1787] ([1790,1791] name[1791,1792] )[1792,1793] ;[1793,1794] name[1795,1796] ([1802,1803] name[1803,1804] )[1804,1805] ;[1805,1806] name[1807,1808] ([1817,1818] name[1818,1819] )[1819,1820] ;[1820,1821] name[1822,1823] ;[1829,1830] name[1831,1832] </>/<=/>=[1832,1833] name[1833,1834] </>/<=/>=[1834,1836] name[1836,1837] ;[1837,1838] name[1839,1840] </>/<=/>=[1840,1841] name[1841,1842] <</>>/>>>[1842,1844] name[1844,1845] ;[1845,1846] name[1847,1848] </>/<=/>=[1849,1850] name[1851,1852] ,[1852,1853] name[1854,1855] </>/<=/>=[1856,1857] name[1858,1859] ;[1859,1860] name[1861,1862] ([1872,1873] name[1873,1874] )[1874,1875] ;[1875,1876] name[1877,1878] ([1878,1879] name[1879,1880] </>/<=/>=[1881,1882] name[1883,1884] ,[1884,1885] name[1886,1887] </>/<=/>=[1888,1889] name[1890,1891] )[1891,1892] ;[1892,1893] name[1894,1895] ([1895,1896] name[1896,1897] ([1907,1908] name[1908,1909] )[1909,1910] )[1910,1911] ;[1911,1912] name[1913,1914] ([1914,1915] name[1915,1916] ,[1919,1920] name[1921,1922] )[1922,1923] ;[1923,1924] [[1925,1926] name[1926,1927] ,[1930,1931] name[1932,1933] ][1936,1937] ;[1937,1938] name[1939,1940] name[1944,1945] ;[1945,1946] name[1947,1948] ([1952,1953] name[1953,1954] )[1954,1955] ;[1955,1956] name[1957,1958] ?[1962,1963] name[1964,1965] :[1966,1967] name[1968,1969] ;[1969,1970] name[1971,1972] ||[1976,1978] name[1979,1980] ;[1980,1981] name[1982,1983] &&[1987,1989] name[1990,1991] ;[1991,1992] name[1993,1994] ;[2002,2003] name[2004,2005] ==/!=/===/!==[2009,2011] name[2012,2013] ;[2013,2014] name[2015,2016] </>/<=/>=[2016,2017] name[2017,2018] </>/<=/>=[2018,2019] +/-[2020,2021] name[2022,2023] ;[2023,2024] name[2025,2026] </>/<=/>=[2026,2027] name[2027,2028] </>/<=/>=[2028,2029] +/-[2030,2031] name[2032,2033] ;[2033,2034] name[2035,2036] </>/<=/>=[2036,2037] name[2037,2038] </>/<=/>=[2038,2039] !/~[2040,2041] name[2041,2042] ;[2042,2043] name[2044,2045] in[2049,2051] name[2052,2053] ;[2053,2054] name[2055,2056] instanceof[2060,2070] name[2071,2072] ;[2072,2073] name[2074,2075] </>/<=/>=[2075,2076] name[2076,2077] </>/<=/>=[2077,2078] [[2079,2080] name[2080,2081] ][2081,2082] ;[2082,2083] name[2084,2085] ([2094,2095] name[2095,2096] )[2096,2097] ;[2097,2098] name[2099,2100] ([2110,2111] name[2111,2112] )[2112,2113] ;[2113,2114] name[2115,2116] ([2121,2122] name[2122,2123] )[2123,2124] ;[2124,2125] name[2126,2127] ([2131,2132] name[2132,2133] )[2133,2134] ;[2134,2135] name[2136,2137] ([2147,2148] name[2148,2149] )[2149,2150] ;[2150,2151] name[2152,2153] ([2160,2161] name[2161,2162] )[2162,2163] ;[2163,2164] name[2165,2166] ([2171,2172] name[2172,2173] )[2173,2174] ;[2174,2175] name[2176,2177] ([2182,2183] name[2183,2184] )[2184,2185] ;[2185,2186] name[2187,2188] ([2194,2195] name[2195,2196] )[2196,2197] ;[2197,2198] name[2199,2205] ([2208,2209] name[2209,2210] )[2210,2211] ;[2211,2212] import[2213,2219] ([2219,2220] string[2220,2223|2221,2222]="a" )[2223,2224] ;[2229,2230] import[2231,2237] .[2237,2238] name[2238,2242] ;[2247,2248] this[2249,2253] ;[2258,2259] this[2260,2264] .[2265,2266] name[2266,2267] ;[2267,2268] ([2269,2270] this[2270,2274] )[2279,2280] .[2280,2281] name[2281,2282] ;[2282,2283] null[2284,2288] ;[2289,2290] name[2291,2300] ;[2312,2313] ([2314,2315] function[2315,2323] ([2324,2325] )[2325,2326] {[2327,2328] }[2328,2329] )[2334,2335] ;[2335,2336] ([2337,2338] class[2338,2343] {[2344,2345] }[2345,2346] )[2351,2352] ;[2352,2353] ([2354,2355] ([2355,2356] )[2356,2357] =>[2358,2360] {[2361,2362] }[2362,2363] )[2363,2364] ;[2369,2370] ([2371,2372] )[2372,2373] =>[2374,2376] name[2377,2378] ;[2383,2384] ([2385,2386] )[2386,2387] =>[2388,2390] ([2391,2392] {[2392,2393] }[2393,2394] )[2394,2395] ;[2400,2401] name[2402,2407] ([2408,2409] )[2409,2410] =>[2411,2413] name[2414,2419] name[2420,2421] ;[2426,2427] name[2428,2429] =[2430,2431] name[2432,2433] ;[2438,2439] name[2440,2441] =[2442,2443] name[2444,2445] ;[2446,2447] name[2448,2451] name[2452,2453] =[2454,2455] name[2456,2457] ,[2462,2463] name[2464,2465] =[2466,2467] name[2468,2469] ;[2470,2471] {[2472,2473] name[2475,2478] name[2479,2480] =[2481,2482] name[2483,2484] ;[2496,2497] }[2498,2499] name[2500,2506] ;[2511,2512] ([2513,2514] name[2514,2520] )[2520,2521] ;[2521,2522] ([2523,2524] name[2524,2525] ,[2530,2531] name[2532,2533] )[2538,2539] ;[2539,2540] ([2541,2542] ([2542,2543] name[2543,2544] )[2549,2550] )[2550,2551] ;[2551,2552] ([2553,2554] ([2554,2555] name[2555,2556] )[2556,2557] )[2562,2563] ;[2563,2564] ([2565,2566] name[2566,2567] )[2567,2568] ;[2573,2574] ([2575,2576] name[2576,2577] ,[2577,2578] name[2579,2580] )[2580,2581] ;[2586,2587] ([2588,2589] name[2589,2590] )[2590,2591] ;[2603,2604] if[2605,2607] ([2608,2609] name[2609,2610] )[2615,2616] {[2617,2618] }[2618,2619] if[2620,2622] ([2623,2624] name[2624,2625] )[2626,2627] {[2628,2629] }[2629,2630] while[2631,2636] ([2637,2638] name[2638,2639] )[2644,2645] {[2646,2647] }[2647,2648] switch[2649,2655] ([2656,2657] name[2657,2658] )[2663,2664] {[2665,2666] case[2667,2671] name[2672,2673] :[2678,2679] }[2680,2681] throw[2682,2687] name[2688,2689] ;[2694,2695] name[2696,2703] ;[2704,2705] name[2706,2707] name[2713,2714] ;[2714,2715] name[2716,2717] name[2725,2726] ;[2726,2727] name[2728,2729] ;[2734,2735] regexp[2735,2738|2736,2737]=/c/ ;[2738,2739] name[2740,2741] /[2747,2748] name[2748,2749] /[2749,2750] name[2750,2751] ;[2751,2752] name[2753,2754] /[2755,2756] name[2756,2757] /[2757,2758] name[2758,2759] ;[2759,2760] name[2761,2762] /[2764,2765] name[2766,2767] ;[2767,2768] ([2769,2770] name[2770,2771] )[2776,2777] /[2778,2779] name[2780,2781] /[2782,2783] name[2784,2785] ;[2785,2786] name[2787,2788] /[2794,2795] name[2796,2797] ;[2797,2798] name[2799,2800] /[2808,2809] num[2810,2811] ;[2811,2812] name[2813,2814] /[2821,2822] num[2823,2824] ;[2824,2825] name[2826,2829] name[2830,2831] =[2832,2833] name[2834,2835] ;[2836,2837] [[2841,2842] name[2842,2843] ][2843,2844] ;[2844,2845] {[2846,2847] name[2849,2852] name[2853,2854] =[2855,2856] name[2857,2858] ;[2859,2860] ([2865,2866] name[2866,2867] )[2867,2868] ;[2868,2869] }[2870,2871] {[2872,2873] name[2875,2878] name[2879,2880] =[2881,2882] name[2883,2884] ([2887,2888] name[2888,2889] )[2889,2890] ;[2890,2891] }[2892,2893] {[2894,2895] name[2897,2900] name[2901,2902] =[2903,2904] name[2905,2906] ;[2907,2908] `[2913,2914] template[2914,2915] `[2915,2916] ;[2916,2917] }[2918,2919] {[2920,2921] name[2923,2926] name[2927,2928] =[2929,2930] name[2931,2932] ++/--[2939,2941] name[2941,2942] ;[2942,2943] }[2944,2945] name[2946,2947] ?.[2947,2949] name[2949,2950] ;[2955,2956] name[2957,2958] ?.[2958,2960] name[2960,2961] ;[2962,2963] name[2964,2965] ?.[2965,2967] name[2967,2968] ([2971,2972] )[2972,2973] .[2974,2975] name[2975,2976] ;[2976,2977] end=2978
```

## parses: tree

```
Program[0,2978] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[8,17]
    expression: Identifier[8,9] name="a"
  body[2]: ExpressionStatement[18,29]
    expression: Identifier[18,19] name="a"
  body[3]: ExpressionStatement[30,43]
    expression: Literal[30,33] value="a" raw="\"a\""
  body[4]: ExpressionStatement[44,60]
    expression: ArrayExpression[44,50]
      elements[0]: Literal[45,46] value=1 raw="1"
      elements[1]: Literal[48,49] value=2 raw="2"
  body[5]: ExpressionStatement[61,81]
    expression: ObjectExpression[62,70]
      properties: Property[64,68] kind="init"
        key: Identifier[64,65] name="a"
        value: Literal[67,68] value=1 raw="1"
  body[6]: ExpressionStatement[82,94]
    expression: Identifier[82,83] name="a"
  body[7]: ExpressionStatement[95,106]
    expression: Identifier[95,96] name="a"
  body[8]: ExpressionStatement[107,118]
    expression: Identifier[107,108] name="a"
  body[9]: ExpressionStatement[119,128]
    expression: Identifier[119,120] name="a"
  body[10]: ExpressionStatement[129,141]
    expression: Identifier[129,130] name="a"
  body[11]: ExpressionStatement[142,155]
    expression: Identifier[142,143] name="a"
  body[12]: ExpressionStatement[156,167]
    expression: MemberExpression[156,166]
      object: Identifier[157,158] name="a"
      property: Identifier[165,166] name="c"
  body[13]: ExpressionStatement[168,180]
    expression: MemberExpression[168,179] computed
      object: Identifier[169,170] name="a"
      property: Identifier[177,178] name="c"
  body[14]: ExpressionStatement[181,192]
    expression: CallExpression[181,191]
      callee: Identifier[182,183] name="a"
  body[15]: ExpressionStatement[193,208]
    expression: NewExpression[193,207]
      callee: Identifier[198,199] name="a"
  body[16]: ExpressionStatement[209,218]
    expression: MemberExpression[209,212]
      object: Identifier[209,210] name="a"
      property: Identifier[211,212] name="b"
  body[17]: ExpressionStatement[219,230]
    expression: BinaryExpression[219,224] operator="+"
      left: Identifier[219,220] name="a"
      right: Identifier[223,224] name="b"
  body[18]: ExpressionStatement[231,242]
    expression: BinaryExpression[231,241] operator="+"
      left: Identifier[231,232] name="a"
      right: Identifier[240,241] name="c"
  body[19]: ExpressionStatement[243,256]
    expression: BinaryExpression[243,255] operator="==="
      left: Identifier[243,244] name="a"
      right: Identifier[254,255] name="c"
  body[20]: ExpressionStatement[257,270]
    expression: BinaryExpression[257,264] operator="==="
      left: Identifier[257,258] name="a"
      right: Identifier[263,264] name="b"
  body[21]: ExpressionStatement[271,282]
    expression: BinaryExpression[271,276] operator="<"
      left: Identifier[271,272] name="a"
      right: Identifier[275,276] name="b"
  body[22]: ExpressionStatement[283,294]
    expression: BinaryExpression[283,293] operator=">"
      left: Identifier[283,284] name="a"
      right: Identifier[292,293] name="c"
  body[23]: ExpressionStatement[295,307]
    expression: BinaryExpression[295,306] operator=">="
      left: Identifier[295,296] name="a"
      right: Identifier[305,306] name="c"
  body[24]: ExpressionStatement[308,320]
    expression: BinaryExpression[308,319] operator=">>"
      left: Identifier[308,309] name="a"
      right: Identifier[318,319] name="c"
  body[25]: ExpressionStatement[321,334]
    expression: BinaryExpression[321,333] operator=">>>"
      left: Identifier[321,322] name="a"
      right: Identifier[332,333] name="c"
  body[26]: ExpressionStatement[335,347]
    expression: LogicalExpression[335,346] operator="&&"
      left: Identifier[335,336] name="a"
      right: Identifier[345,346] name="c"
  body[27]: ExpressionStatement[348,360]
    expression: LogicalExpression[348,354] operator="&&"
      left: Identifier[348,349] name="a"
      right: Identifier[353,354] name="b"
  body[28]: ExpressionStatement[361,378]
    expression: LogicalExpression[361,377] operator="||"
      left: LogicalExpression[361,367] operator="||"
        left: Identifier[361,362] name="a"
        right: Identifier[366,367] name="b"
      right: Identifier[376,377] name="d"
  body[29]: ExpressionStatement[379,391]
    expression: LogicalExpression[379,385] operator="??"
      left: Identifier[379,380] name="a"
      right: Identifier[384,385] name="b"
  body[30]: ExpressionStatement[392,404]
    expression: LogicalExpression[392,403] operator="??"
      left: Identifier[392,393] name="a"
      right: Identifier[402,403] name="c"
  body[31]: ExpressionStatement[405,420]
    expression: ConditionalExpression[405,419]
      test: Identifier[405,406] name="a"
      consequent: Identifier[414,415] name="c"
      alternate: Identifier[418,419] name="d"
  body[32]: ExpressionStatement[421,441]
    expression: ConditionalExpression[421,435]
      test: Identifier[421,422] name="a"
      consequent: Identifier[425,426] name="b"
      alternate: Identifier[434,435] name="d"
  body[33]: ExpressionStatement[442,475]
    expression: ConditionalExpression[442,474]
      test: Identifier[442,443] name="a"
      consequent: Identifier[446,447] name="b"
      alternate: Identifier[473,474] name="g"
  body[34]: ExpressionStatement[476,489]
    expression: SequenceExpression[476,488]
      expressions[0]: Identifier[476,477] name="a"
      expressions[1]: Identifier[479,480] name="b"
      expressions[2]: Identifier[487,488] name="d"
  body[35]: ExpressionStatement[490,498]
    expression: UnaryExpression[490,492] prefix operator="!"
      argument: Identifier[491,492] name="a"
  body[36]: ExpressionStatement[499,513]
    expression: UnaryExpression[499,507] prefix operator="typeof"
      argument: Identifier[506,507] name="a"
  body[37]: ExpressionStatement[514,527]
    expression: AwaitExpression[514,521]
      argument: Identifier[520,521] name="a"
  body[38]: ExpressionStatement[528,536]
    expression: UnaryExpression[528,530] prefix operator="-"
      argument: Identifier[529,530] name="a"
  body[39]: ExpressionStatement[537,546]
    expression: UpdateExpression[537,540] operator="++"
      argument: Identifier[537,538] name="a"
  body[40]: ExpressionStatement[547,559]
    expression: BinaryExpression[547,553] operator="**"
      left: Identifier[547,548] name="a"
      right: Identifier[552,553] name="b"
  body[41]: ExpressionStatement[560,572]
    expression: BinaryExpression[560,571] operator="**"
      left: Identifier[560,561] name="a"
      right: Identifier[570,571] name="c"
  body[42]: ExpressionStatement[573,585]
    expression: BinaryExpression[573,579] operator="in"
      left: Identifier[573,574] name="a"
      right: Identifier[578,579] name="b"
  body[43]: ExpressionStatement[586,598]
    expression: BinaryExpression[586,597] operator="in"
      left: Identifier[586,587] name="a"
      right: Identifier[596,597] name="c"
  body[44]: ExpressionStatement[599,619]
    expression: BinaryExpression[599,613] operator="instanceof"
      left: Identifier[599,600] name="a"
      right: Identifier[612,613] name="b"
  body[45]: ExpressionStatement[620,640]
    expression: BinaryExpression[620,639] operator="instanceof"
      left: Identifier[620,621] name="a"
      right: Identifier[638,639] name="c"
  body[46]: ExpressionStatement[641,655]
    expression: Identifier[641,642] name="a"
  body[47]: ExpressionStatement[656,675]
    expression: Identifier[656,657] name="a"
  body[48]: ExpressionStatement[676,695]
    expression: Identifier[676,677] name="a"
  body[49]: ExpressionStatement[696,711]
    expression: Identifier[696,697] name="a"
  body[50]: ExpressionStatement[712,727]
    expression: Identifier[712,713] name="a"
  body[51]: ExpressionStatement[728,736]
    expression: Identifier[728,729] name="a"
  body[52]: ExpressionStatement[737,746]
    expression: Identifier[737,739] name="as"
  body[53]: ExpressionStatement[747,777]
    expression: Identifier[747,756] name="satisfies"
  body[54]: ExpressionStatement[778,779]
    expression: Identifier[778,779] name="a"
  body[55]: ExpressionStatement[780,787]
    expression: CallExpression[780,786]
      callee: Identifier[780,782] name="as"
      arguments: Identifier[784,785] name="b"
  body[56]: ExpressionStatement[788,789]
    expression: Identifier[788,789] name="a"
  body[57]: ExpressionStatement[790,804]
    expression: CallExpression[790,803]
      callee: Identifier[790,799] name="satisfies"
      arguments: Identifier[801,802] name="b"
  body[58]: ExpressionStatement[805,808]
    expression: Identifier[805,807] name="as"
  body[59]: ExpressionStatement[809,819]
    expression: Identifier[809,818] name="satisfies"
  body[60]: ExpressionStatement[820,827]
    expression: AssignmentExpression[820,826] operator="="
      left: Identifier[820,822] name="as"
      right: Literal[825,826] value=1 raw="1"
  body[61]: ExpressionStatement[828,834]
    expression: CallExpression[828,833]
      callee: Identifier[828,830] name="as"
      arguments: Literal[831,832] value=1 raw="1"
  body[62]: ExpressionStatement[835,840]
    expression: MemberExpression[835,839]
      object: Identifier[835,837] name="as"
      property: Identifier[838,839] name="b"
  body[63]: ExpressionStatement[841,847]
    expression: MemberExpression[841,846] computed
      object: Identifier[841,843] name="as"
      property: Literal[844,845] value=1 raw="1"
  body[64]: ExpressionStatement[848,861]
    expression: CallExpression[848,860]
      callee: Identifier[848,857] name="satisfies"
      arguments: Identifier[858,859] name="a"
  body[65]: ExpressionStatement[862,887]
    expression: CallExpression[862,886]
      callee: Identifier[862,863] name="f"
      arguments[0]: Identifier[864,865] name="a"
      arguments[1]: Identifier[872,873] name="c"
  body[66]: ExpressionStatement[888,908]
    expression: ArrayExpression[888,907]
      elements[0]: Identifier[889,890] name="a"
      elements[1]: SpreadElement[897,901]
        argument: Identifier[900,901] name="c"
  body[67]: ExpressionStatement[909,949]
    expression: ObjectExpression[910,947]
      properties[0]: Property[912,916] kind="init"
        key: Identifier[912,913] name="a"
        value: Identifier[915,916] name="b"
      properties[1]: SpreadElement[923,927]
        argument: Identifier[926,927] name="d"
      properties[2]: Property[934,945] computed kind="init"
        key: Identifier[935,936] name="f"
        value: Identifier[944,945] name="h"
  body[68]: ExpressionStatement[950,962]
    expression: TemplateLiteral[950,961]
      quasis[0]: TemplateElement[951,951] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[960,960] value={"raw":"","cooked":""} tail
      expressions: Identifier[953,954] name="a"
  body[69]: ExpressionStatement[963,976]
    expression: Identifier[963,970] name="return1"
  body[70]: ExpressionStatement[977,989]
    expression: Identifier[977,983] name="throw1"
  body[71]: ExpressionStatement[990,993]
    expression: Identifier[990,991] name="a"
  body[72]: ExpressionStatement[994,998]
    expression: Identifier[994,995] name="a"
  body[73]: ExpressionStatement[999,1004]
    expression: MemberExpression[999,1003]
      object: Identifier[999,1000] name="a"
      property: Identifier[1002,1003] name="b"
  body[74]: ExpressionStatement[1005,1014]
    expression: MemberExpression[1005,1012]
      object: MemberExpression[1005,1009]
        object: Identifier[1005,1006] name="a"
        property: Identifier[1008,1009] name="b"
      property: Identifier[1011,1012] name="c"
  body[75]: ExpressionStatement[1015,1021]
    expression: MemberExpression[1015,1020] computed
      object: Identifier[1015,1016] name="a"
      property: Literal[1018,1019] value=0 raw="0"
  body[76]: ExpressionStatement[1022,1027]
    expression: CallExpression[1022,1026]
      callee: Identifier[1022,1023] name="a"
  body[77]: ExpressionStatement[1028,1035]
    expression: CallExpression[1028,1033]
      callee: Identifier[1028,1029] name="a"
      arguments: Identifier[1031,1032] name="b"
  body[78]: ExpressionStatement[1036,1042]
    expression: ChainExpression[1036,1040]
      expression: MemberExpression[1036,1040] optional
        object: Identifier[1036,1037] name="a"
        property: Identifier[1039,1040] name="b"
  body[79]: ExpressionStatement[1043,1051]
    expression: ChainExpression[1043,1050]
      expression: MemberExpression[1043,1050]
        object: MemberExpression[1043,1047] optional
          object: Identifier[1043,1044] name="a"
          property: Identifier[1046,1047] name="b"
        property: Identifier[1049,1050] name="c"
  body[80]: ExpressionStatement[1052,1063]
    expression: ChainExpression[1052,1062]
      expression: MemberExpression[1052,1062]
        object: MemberExpression[1052,1059]
          object: MemberExpression[1052,1056] optional
            object: Identifier[1052,1053] name="a"
            property: Identifier[1055,1056] name="b"
          property: Identifier[1058,1059] name="c"
        property: Identifier[1061,1062] name="d"
  body[81]: ExpressionStatement[1064,1074]
    expression: MemberExpression[1064,1073]
      object: ChainExpression[1065,1069]
        expression: MemberExpression[1065,1069] optional
          object: Identifier[1065,1066] name="a"
          property: Identifier[1068,1069] name="b"
      property: Identifier[1072,1073] name="c"
  body[82]: ExpressionStatement[1075,1085]
    expression: ChainExpression[1075,1084]
      expression: MemberExpression[1075,1084]
        object: MemberExpression[1075,1081] computed optional
          object: Identifier[1075,1076] name="a"
          property: Identifier[1079,1080] name="b"
        property: Identifier[1083,1084] name="c"
  body[83]: ExpressionStatement[1086,1094]
    expression: ChainExpression[1086,1093]
      expression: CallExpression[1086,1093]
        callee: MemberExpression[1086,1090] optional
          object: Identifier[1086,1087] name="a"
          property: Identifier[1089,1090] name="b"
  body[84]: ExpressionStatement[1095,1104]
    expression: ChainExpression[1095,1103]
      expression: MemberExpression[1095,1103]
        object: CallExpression[1095,1100] optional
          callee: Identifier[1095,1096] name="a"
        property: Identifier[1102,1103] name="b"
  body[85]: ExpressionStatement[1105,1111]
    expression: ChainExpression[1105,1110]
      expression: MemberExpression[1105,1110] optional
        object: Identifier[1105,1106] name="a"
        property: Identifier[1109,1110] name="b"
  body[86]: ExpressionStatement[1112,1122]
    expression: ChainExpression[1112,1120]
      expression: MemberExpression[1112,1120] optional
        object: MemberExpression[1112,1117] computed
          object: Identifier[1112,1113] name="a"
          property: Identifier[1115,1116] name="b"
        property: Identifier[1119,1120] name="c"
  body[87]: ExpressionStatement[1123,1129]
    expression: TaggedTemplateExpression[1123,1128]
      tag: Identifier[1123,1124] name="a"
      quasi: TemplateLiteral[1125,1128]
        quasis: TemplateElement[1126,1127] value={"raw":"b","cooked":"b"} tail
  body[88]: ExpressionStatement[1130,1139]
    expression: NewExpression[1130,1138]
      callee: Identifier[1134,1135] name="a"
  body[89]: ExpressionStatement[1140,1151]
    expression: NewExpression[1140,1150]
      callee: MemberExpression[1144,1148]
        object: Identifier[1144,1145] name="a"
        property: Identifier[1147,1148] name="b"
  body[90]: ExpressionStatement[1152,1160]
    expression: Identifier[1152,1153] name="a"
  body[91]: ExpressionStatement[1161,1166]
    expression: UpdateExpression[1161,1165] operator="++"
      argument: Identifier[1161,1162] name="a"
  body[92]: ExpressionStatement[1167,1172]
    expression: UpdateExpression[1167,1170] prefix operator="++"
      argument: Identifier[1169,1170] name="a"
  body[93]: ExpressionStatement[1173,1181]
    expression: BinaryExpression[1173,1179] operator="+"
      left: Identifier[1173,1174] name="a"
      right: Identifier[1178,1179] name="b"
  body[94]: ExpressionStatement[1182,1189]
    expression: AssignmentExpression[1182,1188] operator="="
      left: Identifier[1182,1183] name="a"
      right: Identifier[1187,1188] name="b"
  body[95]: ExpressionStatement[1190,1198]
    expression: AssignmentExpression[1190,1197] operator="+="
      left: Identifier[1190,1191] name="a"
      right: Identifier[1196,1197] name="b"
  body[96]: ExpressionStatement[1199,1204]
    expression: BinaryExpression[1199,1203] operator="!="
      left: Identifier[1199,1200] name="a"
      right: Identifier[1202,1203] name="b"
  body[97]: ExpressionStatement[1205,1211]
    expression: BinaryExpression[1205,1210] operator="!=="
      left: Identifier[1205,1206] name="a"
      right: Identifier[1209,1210] name="b"
  body[98]: ExpressionStatement[1212,1219]
    expression: BinaryExpression[1212,1218] operator="=="
      left: Identifier[1212,1213] name="a"
      right: Identifier[1217,1218] name="b"
  body[99]: ExpressionStatement[1220,1225]
    expression: Identifier[1220,1221] name="a"
  body[100]: ExpressionStatement[1226,1227]
    expression: Identifier[1226,1227] name="a"
  body[101]: ExpressionStatement[1229,1231]
    expression: Identifier[1229,1230] name="b"
  body[102]: ExpressionStatement[1232,1233]
    expression: Identifier[1232,1233] name="a"
  body[103]: ExpressionStatement[1234,1237]
    expression: UnaryExpression[1234,1236] prefix operator="!"
      argument: Identifier[1235,1236] name="b"
  body[104]: ExpressionStatement[1238,1247]
    expression: AssignmentExpression[1238,1246] operator="="
      left: Identifier[1239,1240] name="a"
      right: Identifier[1245,1246] name="b"
  body[105]: ExpressionStatement[1248,1261]
    expression: AssignmentExpression[1248,1260] operator="="
      left: Identifier[1249,1250] name="a"
      right: Identifier[1259,1260] name="c"
  body[106]: ExpressionStatement[1262,1282]
    expression: AssignmentExpression[1262,1281] operator="="
      left: Identifier[1263,1264] name="a"
      right: Identifier[1280,1281] name="c"
  body[107]: ExpressionStatement[1283,1297]
    expression: AssignmentExpression[1283,1296] operator="+="
      left: Identifier[1284,1285] name="a"
      right: Identifier[1295,1296] name="c"
  body[108]: ExpressionStatement[1298,1309]
    expression: UpdateExpression[1298,1308] operator="++"
      argument: Identifier[1299,1300] name="a"
  body[109]: ExpressionStatement[1310,1321]
    expression: UpdateExpression[1310,1320] prefix operator="--"
      argument: Identifier[1313,1314] name="a"
  body[110]: ExpressionStatement[1322,1335]
    expression: AssignmentExpression[1322,1334] operator="="
      left: ArrayPattern[1322,1330]
        elements: Identifier[1323,1324] name="a"
      right: Identifier[1333,1334] name="c"
  body[111]: ExpressionStatement[1336,1345]
    expression: AssignmentExpression[1336,1344] operator="="
      left: ArrayPattern[1336,1340]
        elements: Identifier[1337,1338] name="a"
      right: Identifier[1343,1344] name="c"
  body[112]: ExpressionStatement[1346,1361]
    expression: AssignmentExpression[1346,1360] operator="="
      left: ArrayPattern[1346,1356]
        elements: Identifier[1348,1349] name="a"
      right: Identifier[1359,1360] name="c"
  body[113]: ExpressionStatement[1362,1375]
    expression: AssignmentExpression[1362,1374] operator="="
      left: ArrayPattern[1362,1370]
        elements: AssignmentPattern[1363,1369]
          left: Identifier[1363,1364] name="a"
          right: Literal[1368,1369] value=1 raw="1"
      right: Identifier[1373,1374] name="c"
  body[114]: ExpressionStatement[1376,1396]
    expression: AssignmentExpression[1377,1394] operator="="
      left: ObjectPattern[1377,1390]
        properties: Property[1379,1383] kind="init"
          key: Identifier[1379,1380] name="a"
          value: Identifier[1382,1383] name="b"
      right: Identifier[1393,1394] name="d"
  body[115]: ExpressionStatement[1397,1413]
    expression: AssignmentExpression[1398,1411] operator="="
      left: ObjectPattern[1398,1407]
        properties: Property[1400,1404] kind="init"
          key: Identifier[1400,1401] name="a"
          value: Identifier[1403,1404] name="b"
      right: Identifier[1410,1411] name="d"
  body[116]: ExpressionStatement[1414,1436]
    expression: AssignmentExpression[1415,1434] operator="="
      left: ObjectPattern[1415,1430]
        properties: Property[1417,1428] kind="init"
          key: Identifier[1417,1418] name="a"
          value: Identifier[1421,1422] name="b"
      right: Identifier[1433,1434] name="d"
  body[117]: ExpressionStatement[1437,1457]
    expression: AssignmentExpression[1438,1455] operator="="
      left: ObjectPattern[1438,1451]
        properties: Property[1440,1449] kind="init"
          key: Identifier[1440,1441] name="a"
          value: AssignmentPattern[1443,1449]
            left: Identifier[1443,1444] name="b"
            right: Literal[1448,1449] value=1 raw="1"
      right: Identifier[1454,1455] name="d"
  body[118]: ForOfStatement[1458,1478]
    left: Identifier[1463,1464] name="a"
    right: Identifier[1473,1474] name="c"
    body: BlockStatement[1476,1478]
  body[119]: ForOfStatement[1479,1501]
    left: Identifier[1485,1486] name="a"
    right: Identifier[1496,1497] name="c"
    body: BlockStatement[1499,1501]
  body[120]: ForInStatement[1502,1524]
    left: Identifier[1508,1509] name="a"
    right: Identifier[1519,1520] name="c"
    body: BlockStatement[1522,1524]
  body[121]: ForOfStatement[1525,1541]
    left: Identifier[1530,1531] name="a"
    right: Identifier[1536,1537] name="b"
    body: BlockStatement[1539,1541]
  body[122]: ExpressionStatement[1542,1554]
    expression: UnaryExpression[1542,1553] prefix operator="delete"
      argument: MemberExpression[1549,1553]
        object: Identifier[1549,1550] name="a"
        property: Identifier[1552,1553] name="b"
  body[123]: ExpressionStatement[1555,1573]
    expression: UnaryExpression[1555,1572] prefix operator="delete"
      argument: MemberExpression[1562,1572]
        object: Identifier[1563,1564] name="a"
        property: Identifier[1571,1572] name="c"
  body[124]: ExpressionStatement[1574,1586]
    expression: UnaryExpression[1574,1580] prefix operator="void"
      argument: Identifier[1579,1580] name="a"
  body[125]: ExpressionStatement[1587,1597]
    expression: BinaryExpression[1587,1596] operator=">"
      left: BinaryExpression[1587,1592] operator="<"
        left: Identifier[1587,1588] name="a"
        right: Identifier[1591,1592] name="b"
      right: Identifier[1595,1596] name="c"
  body[126]: ExpressionStatement[1598,1606]
    expression: CallExpression[1598,1605]
      callee: Identifier[1598,1599] name="a"
      arguments: Identifier[1603,1604] name="c"
  body[127]: ExpressionStatement[1607,1618]
    expression: CallExpression[1607,1617]
      callee: Identifier[1607,1608] name="a"
      arguments: Identifier[1615,1616] name="d"
  body[128]: ExpressionStatement[1619,1624]
    expression: Identifier[1619,1620] name="a"
  body[129]: ExpressionStatement[1625,1634]
    expression: ChainExpression[1625,1633]
      expression: CallExpression[1625,1633] optional
        callee: Identifier[1625,1626] name="a"
  body[130]: ExpressionStatement[1635,1645]
    expression: ChainExpression[1635,1644]
      expression: CallExpression[1635,1644] optional
        callee: Identifier[1635,1636] name="a"
        arguments: Identifier[1642,1643] name="c"
  body[131]: ExpressionStatement[1646,1657]
    expression: ChainExpression[1646,1656]
      expression: CallExpression[1646,1656]
        callee: MemberExpression[1646,1650] optional
          object: Identifier[1646,1647] name="a"
          property: Identifier[1649,1650] name="b"
        arguments: Identifier[1654,1655] name="d"
  body[132]: ExpressionStatement[1658,1671]
    expression: ChainExpression[1658,1670]
      expression: CallExpression[1658,1670]
        callee: MemberExpression[1658,1664] computed optional
          object: Identifier[1658,1659] name="a"
          property: Identifier[1662,1663] name="b"
        arguments: Identifier[1668,1669] name="d"
  body[133]: ExpressionStatement[1672,1682]
    expression: CallExpression[1672,1681]
      callee: MemberExpression[1672,1675]
        object: Identifier[1672,1673] name="a"
        property: Identifier[1674,1675] name="b"
      arguments: Identifier[1679,1680] name="d"
  body[134]: ExpressionStatement[1683,1690]
    expression: MemberExpression[1683,1686]
      object: Identifier[1683,1684] name="a"
      property: Identifier[1685,1686] name="b"
  body[135]: ExpressionStatement[1691,1699]
    expression: TaggedTemplateExpression[1691,1698]
      tag: Identifier[1691,1692] name="a"
      quasi: TemplateLiteral[1695,1698]
        quasis: TemplateElement[1696,1697] value={"raw":"c","cooked":"c"} tail
  body[136]: ExpressionStatement[1700,1710]
    expression: TaggedTemplateExpression[1700,1709]
      tag: MemberExpression[1700,1703]
        object: Identifier[1700,1701] name="a"
        property: Identifier[1702,1703] name="b"
      quasi: TemplateLiteral[1706,1709]
        quasis: TemplateElement[1707,1708] value={"raw":"d","cooked":"d"} tail
  body[137]: ExpressionStatement[1711,1720]
    expression: NewExpression[1711,1716]
      callee: Identifier[1715,1716] name="a"
  body[138]: ExpressionStatement[1721,1732]
    expression: NewExpression[1721,1731]
      callee: Identifier[1725,1726] name="a"
  body[139]: ExpressionStatement[1733,1747]
    expression: NewExpression[1733,1746]
      callee: MemberExpression[1737,1740]
        object: Identifier[1737,1738] name="a"
        property: Identifier[1739,1740] name="b"
      arguments: Identifier[1744,1745] name="d"
  body[140]: ExpressionStatement[1748,1765]
    expression: NewExpression[1748,1764]
      callee: Identifier[1752,1753] name="a"
  body[141]: ExpressionStatement[1766,1779]
    expression: NewExpression[1766,1778]
      callee: Identifier[1771,1772] name="a"
  body[142]: ExpressionStatement[1780,1794]
    expression: CallExpression[1780,1793]
      callee: CallExpression[1780,1787]
        callee: Identifier[1780,1781] name="a"
        arguments: Identifier[1785,1786] name="c"
      arguments: Identifier[1791,1792] name="e"
  body[143]: ExpressionStatement[1795,1806]
    expression: CallExpression[1795,1805]
      callee: Identifier[1795,1796] name="a"
      arguments: Identifier[1803,1804] name="d"
  body[144]: ExpressionStatement[1807,1821]
    expression: CallExpression[1807,1820]
      callee: Identifier[1807,1808] name="a"
      arguments: Identifier[1818,1819] name="e"
  body[145]: ExpressionStatement[1822,1830]
    expression: Identifier[1822,1823] name="a"
  body[146]: ExpressionStatement[1831,1838]
    expression: BinaryExpression[1831,1837] operator=">="
      left: BinaryExpression[1831,1834] operator="<"
        left: Identifier[1831,1832] name="a"
        right: Identifier[1833,1834] name="b"
      right: Identifier[1836,1837] name="c"
  body[147]: ExpressionStatement[1839,1846]
    expression: BinaryExpression[1839,1845] operator="<"
      left: Identifier[1839,1840] name="a"
      right: BinaryExpression[1841,1845] operator=">>"
        left: Identifier[1841,1842] name="b"
        right: Identifier[1844,1845] name="c"
  body[148]: ExpressionStatement[1847,1860]
    expression: SequenceExpression[1847,1859]
      expressions[0]: BinaryExpression[1847,1852] operator="<"
        left: Identifier[1847,1848] name="a"
        right: Identifier[1851,1852] name="b"
      expressions[1]: BinaryExpression[1854,1859] operator=">"
        left: Identifier[1854,1855] name="c"
        right: Identifier[1858,1859] name="d"
  body[149]: ExpressionStatement[1861,1876]
    expression: CallExpression[1861,1875]
      callee: Identifier[1861,1862] name="a"
      arguments: Identifier[1873,1874] name="d"
  body[150]: ExpressionStatement[1877,1893]
    expression: CallExpression[1877,1892]
      callee: Identifier[1877,1878] name="f"
      arguments[0]: BinaryExpression[1879,1884] operator="<"
        left: Identifier[1879,1880] name="a"
        right: Identifier[1883,1884] name="b"
      arguments[1]: BinaryExpression[1886,1891] operator=">"
        left: Identifier[1886,1887] name="c"
        right: Identifier[1890,1891] name="d"
  body[151]: ExpressionStatement[1894,1912]
    expression: CallExpression[1894,1911]
      callee: Identifier[1894,1895] name="f"
      arguments: CallExpression[1896,1910]
        callee: Identifier[1896,1897] name="a"
        arguments: Identifier[1908,1909] name="d"
  body[152]: ExpressionStatement[1913,1924]
    expression: CallExpression[1913,1923]
      callee: Identifier[1913,1914] name="f"
      arguments[0]: Identifier[1915,1916] name="a"
      arguments[1]: Identifier[1921,1922] name="c"
  body[153]: ExpressionStatement[1925,1938]
    expression: ArrayExpression[1925,1937]
      elements[0]: Identifier[1926,1927] name="a"
      elements[1]: Identifier[1932,1933] name="c"
  body[154]: ExpressionStatement[1939,1940]
    expression: Identifier[1939,1940] name="a"
  body[155]: ExpressionStatement[1944,1946]
    expression: Identifier[1944,1945] name="c"
  body[156]: ExpressionStatement[1947,1956]
    expression: CallExpression[1947,1955]
      callee: Identifier[1947,1948] name="a"
      arguments: Identifier[1953,1954] name="c"
  body[157]: ExpressionStatement[1957,1970]
    expression: ConditionalExpression[1957,1969]
      test: Identifier[1957,1958] name="a"
      consequent: Identifier[1964,1965] name="c"
      alternate: Identifier[1968,1969] name="d"
  body[158]: ExpressionStatement[1971,1981]
    expression: LogicalExpression[1971,1980] operator="||"
      left: Identifier[1971,1972] name="a"
      right: Identifier[1979,1980] name="c"
  body[159]: ExpressionStatement[1982,1992]
    expression: LogicalExpression[1982,1991] operator="&&"
      left: Identifier[1982,1983] name="a"
      right: Identifier[1990,1991] name="c"
  body[160]: ExpressionStatement[1993,2003]
    expression: Identifier[1993,1994] name="a"
  body[161]: ExpressionStatement[2004,2014]
    expression: BinaryExpression[2004,2013] operator="=="
      left: Identifier[2004,2005] name="a"
      right: Identifier[2012,2013] name="c"
  body[162]: ExpressionStatement[2015,2024]
    expression: BinaryExpression[2015,2023] operator=">"
      left: BinaryExpression[2015,2018] operator="<"
        left: Identifier[2015,2016] name="a"
        right: Identifier[2017,2018] name="b"
      right: UnaryExpression[2020,2023] prefix operator="+"
        argument: Identifier[2022,2023] name="c"
  body[163]: ExpressionStatement[2025,2034]
    expression: BinaryExpression[2025,2033] operator=">"
      left: BinaryExpression[2025,2028] operator="<"
        left: Identifier[2025,2026] name="a"
        right: Identifier[2027,2028] name="b"
      right: UnaryExpression[2030,2033] prefix operator="-"
        argument: Identifier[2032,2033] name="c"
  body[164]: ExpressionStatement[2035,2043]
    expression: BinaryExpression[2035,2042] operator=">"
      left: BinaryExpression[2035,2038] operator="<"
        left: Identifier[2035,2036] name="a"
        right: Identifier[2037,2038] name="b"
      right: UnaryExpression[2040,2042] prefix operator="!"
        argument: Identifier[2041,2042] name="c"
  body[165]: ExpressionStatement[2044,2054]
    expression: BinaryExpression[2044,2053] operator="in"
      left: Identifier[2044,2045] name="a"
      right: Identifier[2052,2053] name="c"
  body[166]: ExpressionStatement[2055,2073]
    expression: BinaryExpression[2055,2072] operator="instanceof"
      left: Identifier[2055,2056] name="a"
      right: Identifier[2071,2072] name="c"
  body[167]: ExpressionStatement[2074,2083]
    expression: BinaryExpression[2074,2082] operator=">"
      left: BinaryExpression[2074,2077] operator="<"
        left: Identifier[2074,2075] name="a"
        right: Identifier[2076,2077] name="b"
      right: ArrayExpression[2079,2082]
        elements: Identifier[2080,2081] name="c"
  body[168]: ExpressionStatement[2084,2098]
    expression: CallExpression[2084,2097]
      callee: Identifier[2084,2085] name="a"
      arguments: Identifier[2095,2096] name="c"
  body[169]: ExpressionStatement[2099,2114]
    expression: CallExpression[2099,2113]
      callee: Identifier[2099,2100] name="a"
      arguments: Identifier[2111,2112] name="d"
  body[170]: ExpressionStatement[2115,2125]
    expression: CallExpression[2115,2124]
      callee: Identifier[2115,2116] name="a"
      arguments: Identifier[2122,2123] name="c"
  body[171]: ExpressionStatement[2126,2135]
    expression: CallExpression[2126,2134]
      callee: Identifier[2126,2127] name="a"
      arguments: Identifier[2132,2133] name="b"
  body[172]: ExpressionStatement[2136,2151]
    expression: CallExpression[2136,2150]
      callee: Identifier[2136,2137] name="a"
      arguments: Identifier[2148,2149] name="c"
  body[173]: ExpressionStatement[2152,2164]
    expression: CallExpression[2152,2163]
      callee: Identifier[2152,2153] name="a"
      arguments: Identifier[2161,2162] name="d"
  body[174]: ExpressionStatement[2165,2175]
    expression: CallExpression[2165,2174]
      callee: Identifier[2165,2166] name="a"
      arguments: Identifier[2172,2173] name="c"
  body[175]: ExpressionStatement[2176,2186]
    expression: CallExpression[2176,2185]
      callee: Identifier[2176,2177] name="a"
      arguments: Identifier[2183,2184] name="c"
  body[176]: ExpressionStatement[2187,2198]
    expression: CallExpression[2187,2197]
      callee: Identifier[2187,2188] name="a"
      arguments: Identifier[2195,2196] name="b"
  body[177]: ExpressionStatement[2199,2212]
    expression: CallExpression[2199,2211]
      callee: Identifier[2199,2205] name="super1"
      arguments: Identifier[2209,2210] name="b"
  body[178]: ExpressionStatement[2213,2230]
    expression: ImportExpression[2213,2224]
      source: Literal[2220,2223] value="a" raw="\"a\""
  body[179]: ExpressionStatement[2231,2248]
    expression: MetaProperty[2231,2242]
      meta: Identifier[2231,2237] name="import"
      property: Identifier[2238,2242] name="meta"
  body[180]: ExpressionStatement[2249,2259]
    expression: ThisExpression[2249,2253]
  body[181]: ExpressionStatement[2260,2268]
    expression: MemberExpression[2260,2267]
      object: ThisExpression[2260,2264]
      property: Identifier[2266,2267] name="a"
  body[182]: ExpressionStatement[2269,2283]
    expression: MemberExpression[2269,2282]
      object: ThisExpression[2270,2274]
      property: Identifier[2281,2282] name="b"
  body[183]: ExpressionStatement[2284,2290]
    expression: Literal[2284,2288] raw="null"
  body[184]: ExpressionStatement[2291,2313]
    expression: Identifier[2291,2300] name="undefined"
  body[185]: ExpressionStatement[2314,2336]
    expression: FunctionExpression[2315,2329]
      body: BlockStatement[2327,2329]
  body[186]: ExpressionStatement[2337,2353]
    expression: ClassExpression[2338,2346]
      body: ClassBody[2344,2346]
  body[187]: ExpressionStatement[2354,2370]
    expression: ArrowFunctionExpression[2355,2363]
      body: BlockStatement[2361,2363]
  body[188]: ExpressionStatement[2371,2384]
    expression: ArrowFunctionExpression[2371,2378] expression
      body: Identifier[2377,2378] name="a"
  body[189]: ExpressionStatement[2385,2401]
    expression: ArrowFunctionExpression[2385,2395] expression
      body: ObjectExpression[2392,2394]
  body[190]: ExpressionStatement[2402,2427]
    expression: ArrowFunctionExpression[2402,2421] expression async
      body: AwaitExpression[2414,2421]
        argument: Identifier[2420,2421] name="a"
  body[191]: ExpressionStatement[2428,2439]
    expression: AssignmentExpression[2428,2433] operator="="
      left: Identifier[2428,2429] name="a"
      right: Identifier[2432,2433] name="b"
  body[192]: ExpressionStatement[2440,2447]
    expression: AssignmentExpression[2440,2445] operator="="
      left: Identifier[2440,2441] name="a"
      right: Identifier[2444,2445] name="b"
  body[193]: VariableDeclaration[2448,2471] kind="let"
    declarations[0]: VariableDeclarator[2452,2457]
      id: Identifier[2452,2453] name="a"
      init: Identifier[2456,2457] name="b"
    declarations[1]: VariableDeclarator[2464,2469]
      id: Identifier[2464,2465] name="d"
      init: Identifier[2468,2469] name="e"
  body[194]: BlockStatement[2472,2499]
    body: VariableDeclaration[2475,2497] kind="let"
      declarations: VariableDeclarator[2479,2484]
        id: Identifier[2479,2480] name="a"
        init: Identifier[2483,2484] name="b"
  body[195]: ExpressionStatement[2500,2512]
    expression: Identifier[2500,2506] name="yield1"
  body[196]: ExpressionStatement[2513,2522]
    expression: Identifier[2514,2520] name="yield1"
  body[197]: ExpressionStatement[2523,2540]
    expression: SequenceExpression[2524,2533]
      expressions[0]: Identifier[2524,2525] name="a"
      expressions[1]: Identifier[2532,2533] name="c"
  body[198]: ExpressionStatement[2541,2552]
    expression: Identifier[2543,2544] name="a"
  body[199]: ExpressionStatement[2553,2564]
    expression: Identifier[2555,2556] name="a"
  body[200]: ExpressionStatement[2565,2574]
    expression: Identifier[2566,2567] name="a"
  body[201]: ExpressionStatement[2575,2587]
    expression: SequenceExpression[2576,2580]
      expressions[0]: Identifier[2576,2577] name="a"
      expressions[1]: Identifier[2579,2580] name="b"
  body[202]: ExpressionStatement[2588,2604]
    expression: Identifier[2589,2590] name="a"
  body[203]: IfStatement[2605,2619]
    test: Identifier[2609,2610] name="a"
    consequent: BlockStatement[2617,2619]
  body[204]: IfStatement[2620,2630]
    test: Identifier[2624,2625] name="a"
    consequent: BlockStatement[2628,2630]
  body[205]: WhileStatement[2631,2648]
    test: Identifier[2638,2639] name="a"
    body: BlockStatement[2646,2648]
  body[206]: SwitchStatement[2649,2681]
    discriminant: Identifier[2657,2658] name="a"
    cases: SwitchCase[2667,2679]
      test: Identifier[2672,2673] name="c"
  body[207]: ThrowStatement[2682,2695]
    argument: Identifier[2688,2689] name="a"
  body[208]: ExpressionStatement[2696,2705]
    expression: Identifier[2696,2703] name="return1"
  body[209]: ExpressionStatement[2706,2707]
    expression: Identifier[2706,2707] name="a"
  body[210]: ExpressionStatement[2713,2715]
    expression: Identifier[2713,2714] name="c"
  body[211]: ExpressionStatement[2716,2717]
    expression: Identifier[2716,2717] name="a"
  body[212]: ExpressionStatement[2725,2727]
    expression: Identifier[2725,2726] name="c"
  body[213]: ExpressionStatement[2728,2735]
    expression: Identifier[2728,2729] name="a"
  body[214]: ExpressionStatement[2735,2739]
    expression: Literal[2735,2738] raw="/c/"
  body[215]: ExpressionStatement[2740,2752]
    expression: BinaryExpression[2740,2751] operator="/"
      left: BinaryExpression[2740,2749] operator="/"
        left: Identifier[2740,2741] name="a"
        right: Identifier[2748,2749] name="c"
      right: Identifier[2750,2751] name="g"
  body[216]: ExpressionStatement[2753,2760]
    expression: BinaryExpression[2753,2759] operator="/"
      left: BinaryExpression[2753,2757] operator="/"
        left: Identifier[2753,2754] name="a"
        right: Identifier[2756,2757] name="b"
      right: Identifier[2758,2759] name="c"
  body[217]: ExpressionStatement[2761,2768]
    expression: BinaryExpression[2761,2767] operator="/"
      left: Identifier[2761,2762] name="a"
      right: Identifier[2766,2767] name="b"
  body[218]: ExpressionStatement[2769,2786]
    expression: BinaryExpression[2769,2785] operator="/"
      left: BinaryExpression[2769,2781] operator="/"
        left: Identifier[2770,2771] name="a"
        right: Identifier[2780,2781] name="c"
      right: Identifier[2784,2785] name="d"
  body[219]: ExpressionStatement[2787,2798]
    expression: BinaryExpression[2787,2797] operator="/"
      left: Identifier[2787,2788] name="a"
      right: Identifier[2796,2797] name="c"
  body[220]: ExpressionStatement[2799,2812]
    expression: BinaryExpression[2799,2811] operator="/"
      left: Identifier[2799,2800] name="a"
      right: Literal[2810,2811] value=2 raw="2"
  body[221]: ExpressionStatement[2813,2825]
    expression: BinaryExpression[2813,2824] operator="/"
      left: Identifier[2813,2814] name="a"
      right: Literal[2823,2824] value=2 raw="2"
  body[222]: VariableDeclaration[2826,2835] kind="let"
    declarations: VariableDeclarator[2830,2835]
      id: Identifier[2830,2831] name="x"
      init: Identifier[2834,2835] name="a"
  body[223]: ExpressionStatement[2841,2845]
    expression: ArrayExpression[2841,2844]
      elements: Identifier[2842,2843] name="c"
  body[224]: BlockStatement[2846,2871]
    body[0]: VariableDeclaration[2849,2858] kind="let"
      declarations: VariableDeclarator[2853,2858]
        id: Identifier[2853,2854] name="x"
        init: Identifier[2857,2858] name="a"
    body[1]: ExpressionStatement[2865,2869]
      expression: Identifier[2866,2867] name="c"
  body[225]: BlockStatement[2872,2893]
    body: VariableDeclaration[2875,2891] kind="let"
      declarations: VariableDeclarator[2879,2890]
        id: Identifier[2879,2880] name="x"
        init: CallExpression[2883,2890]
          callee: Identifier[2883,2884] name="a"
          arguments: Identifier[2888,2889] name="c"
  body[226]: BlockStatement[2894,2919]
    body[0]: VariableDeclaration[2897,2906] kind="let"
      declarations: VariableDeclarator[2901,2906]
        id: Identifier[2901,2902] name="x"
        init: Identifier[2905,2906] name="a"
    body[1]: ExpressionStatement[2913,2917]
      expression: TemplateLiteral[2913,2916]
        quasis: TemplateElement[2914,2915] value={"raw":"c","cooked":"c"} tail
  body[227]: BlockStatement[2920,2945]
    body[0]: VariableDeclaration[2923,2932] kind="let"
      declarations: VariableDeclarator[2927,2932]
        id: Identifier[2927,2928] name="x"
        init: Identifier[2931,2932] name="a"
    body[1]: ExpressionStatement[2939,2943]
      expression: UpdateExpression[2939,2942] prefix operator="++"
        argument: Identifier[2941,2942] name="c"
  body[228]: ExpressionStatement[2946,2956]
    expression: ChainExpression[2946,2950]
      expression: MemberExpression[2946,2950] optional
        object: Identifier[2946,2947] name="a"
        property: Identifier[2949,2950] name="b"
  body[229]: ExpressionStatement[2957,2963]
    expression: ChainExpression[2957,2961]
      expression: MemberExpression[2957,2961] optional
        object: Identifier[2957,2958] name="a"
        property: Identifier[2960,2961] name="b"
  body[230]: ExpressionStatement[2964,2977]
    expression: ChainExpression[2964,2976]
      expression: MemberExpression[2964,2976]
        object: CallExpression[2964,2973]
          callee: MemberExpression[2964,2968] optional
            object: Identifier[2964,2965] name="a"
            property: Identifier[2967,2968] name="b"
        property: Identifier[2975,2976] name="d"
```

## prints {"mode":"beautify"}: code

```
a;
a;
a;
"a";
[1, 2];
({ a: 1 });
a;
a;
a;
a;
a;
a;
a.c;
a[c];
a();
new a();
a.b;
a + b;
a + c;
a === c;
a === b;
a < b;
a > c;
a >= c;
a >> c;
a >>> c;
a && c;
a && b;
a || b || d;
a ?? b;
a ?? c;
a ? c : d;
a ? b : d;
a ? b : g;
a, b, d;
!a;
typeof a;
await a;
-a;
a++;
a ** b;
a ** c;
a in b;
a in c;
a instanceof b;
a instanceof c;
a;
a;
a;
a;
a;
a;
as;
satisfies;
a;
as(b);
a;
satisfies(b);
as;
satisfies;
as = 1;
as(1);
as.b;
as[1];
satisfies(a);
f(a, c);
[a, ...c];
({ a: b, ...d, [f]: h });
`${a}`;
return1;
throw1;
a;
a;
a.b;
a.b.c;
a[0];
a();
a(b);
a?.b;
a?.b.c;
a?.b.c.d;
(a?.b).c;
a?.[b].c;
a?.b();
a?.().b;
a?.b;
a[b]?.c;
a`b`;
new a();
new a.b();
a;
a++;
++a;
a + b;
a = b;
a += b;
a != b;
a !== b;
a == b;
a;
a;
b;
a;
!b;
a = b;
a = c;
a = c;
a += c;
a++;
--a;
[a] = c;
[a] = c;
[a] = c;
[a = 1] = c;
({ a: b } = d);
({ a: b } = d);
({ a: b } = d);
({ a: b = 1 } = d);
for (a of c) {}
for (a of c) {}
for (a in c) {}
for (a of b) {}
delete a.b;
delete a.c;
void a;
a < b > c;
a(c);
a(d);
a;
a?.();
a?.(c);
a?.b(d);
a?.[b](d);
a.b(d);
a.b;
a`c`;
a.b`d`;
new a();
new a();
new a.b(d);
new a();
new a();
a(c)(e);
a(d);
a(e);
a;
a < b >= c;
a < b >> c;
a < b, c > d;
a(d);
f(a < b, c > d);
f(a(d));
f(a, c);
[a, c];
a;
c;
a(c);
a ? c : d;
a || c;
a && c;
a;
a == c;
a < b > +c;
a < b > -c;
a < b > !c;
a in c;
a instanceof c;
a < b > [c];
a(c);
a(d);
a(c);
a(b);
a(c);
a(d);
a(c);
a(c);
a(b);
super1(b);
import("a");
import.meta;
this;
this.a;
this.b;
null;
undefined;
(function () {});
(class {});
() => {};
() => a;
() => ({});
async () => await a;
a = b;
a = b;
let a = b, d = e;
{
  let a = b;
}
yield1;
yield1;
a, c;
a;
a;
a;
a, b;
a;
if (a) {}
if (a) {}
while (a) {}
switch (a) {
  case c:
}
throw a;
return1;
a;
c;
a;
c;
a;
/c/;
a / c / g;
a / b / c;
a / b;
a / c / d;
a / c;
a / 2;
a / 2;
let x = a;
[c];
{
  let x = a;
  c;
}
{
  let x = a(c);
}
{
  let x = a;
  `c`;
}
{
  let x = a;
  ++c;
}
a?.b;
a?.b;
a?.b().d;
```

## prints {"mode":"minify"}: code

```
a;a;a;"a";[1,2];({a:1});a;a;a;a;a;a;a.c;a[c];a();new a;a.b;a+b;a+c;a===c;a===b;a<b;a>c;a>=c;a>>c;a>>>c;a&&c;a&&b;a||b||d;a??b;a??c;a?c:d;a?b:d;a?b:g;a,b,d;!a;typeof a;await a;-a;a++;a**b;a**c;a in b;a in c;a instanceof b;a instanceof c;a;a;a;a;a;a;as;satisfies;a;as(b);a;satisfies(b);as;satisfies;as=1;as(1);as.b;as[1];satisfies(a);f(a,c);[a,...c];({a:b,...d,[f]:h});`${a}`;return1;throw1;a;a;a.b;a.b.c;a[0];a();a(b);a?.b;a?.b.c;a?.b.c.d;(a?.b).c;a?.[b].c;a?.b();a?.().b;a?.b;a[b]?.c;a`b`;new a;new a.b;a;a++;++a;a+b;a=b;a+=b;a!=b;a!==b;a==b;a;a;b;a;!b;a=b;a=c;a=c;a+=c;a++;--a;[a]=c;[a]=c;[a]=c;[a=1]=c;({a:b}=d);({a:b}=d);({a:b}=d);({a:b=1}=d);for(a of c){}for(a of c){}for(a in c){}for(a of b){}delete a.b;delete a.c;void a;a<b>c;a(c);a(d);a;a?.();a?.(c);a?.b(d);a?.[b](d);a.b(d);a.b;a`c`;a.b`d`;new a;new a;new a.b(d);new a;new a;a(c)(e);a(d);a(e);a;a<b>=c;a<b>>c;a<b,c>d;a(d);f(a<b,c>d);f(a(d));f(a,c);[a,c];a;c;a(c);a?c:d;a||c;a&&c;a;a==c;a<b>+c;a<b>-c;a<b>!c;a in c;a instanceof c;a<b>[c];a(c);a(d);a(c);a(b);a(c);a(d);a(c);a(c);a(b);super1(b);import("a");import.meta;this;this.a;this.b;null;undefined;(function(){});(class{});()=>{};()=>a;()=>({});async()=>await a;a=b;a=b;let a=b,d=e;{let a=b}yield1;yield1;a,c;a;a;a;a,b;a;if(a){}if(a){}while(a){}switch(a){case c:}throw a;return1;a;c;a;c;a;/c/;a/c/g;a/b/c;a/b;a/c/d;a/c;a/2;a/2;let x=a;[c];{let x=a;c}{let x=a(c)}{let x=a;`c`}{let x=a;++c}a?.b;a?.b;a?.b().d;
```

## prints {"mode":"copy"}: code

```
a     ;
a       ;
a         ;
"a"         ;
[1, 2]         ;
({ a: 1 })         ;
a          ;
a         ;
a         ;
a       ;
a          ;
a           ;
(a     ).c;
(a     )[c];
(a     )();
new (a     )();
a.b     ;
a + b     ;
a      + c;
a      === c;
a === b     ;
a < b     ;
a      > c;
a      >= c;
a      >> c;
a      >>> c;
a      && c;
a && b     ;
a || b      || d;
a ?? b     ;
a      ?? c;
a      ? c : d;
a ? b      : d     ;
a ? b                        : g;
a, b     , d;
!a     ;
typeof a     ;
await a     ;
-a     ;
a++     ;
a ** b     ;
a      ** c;
a in b     ;
a      in c;
a instanceof b     ;
a      instanceof c;
a            ;
a                 ;
a                 ;
a             ;
a             ;
a      ;
as      ;
satisfies                    ;
a
as (b);
a
satisfies (b);
as;
satisfies;
as = 1;
as(1);
as.b;
as[1];
satisfies(a);
f(a     , c            );
[a     , ...c     ];
({ a: b     , ...d     , [f     ]: h });
`${a     }`;
return1     ;
throw1     ;
a ;
a  ;
a .b;
a .b .c ;
a [0];
a ();
a (b) ;
a?.b ;
a?.b .c;
a?.b .c .d;
(a?.b) .c;
a?.[b] .c;
a?.b ();
a?.() .b;
a ?.b;
a [b]?.c ;
a `b`;
new a ();
new a .b();
a      ;
a ++;
++a ;
a  + b ;
a  = b;
a  += b;
a!=b;
a!==b;
a  ==b;
a   ;
a 
b;
a
!b;
(a ) = b;
(a     ) = c;
(a            ) = c;
(a     ) += c;
(a     )++;
--(a     );
[a     ] = c;
[a ] = c;
[(a     )] = c;
[a  = 1] = c;
({ a: b      } = d);
({ a: b  } = d);
({ a: (b     ) } = d);
({ a: b  = 1 } = d);
for (a      of c) {}
for ((a     ) of c) {}
for ((a     ) in c) {}
for (a  of b) {}
delete a .b;
delete (a     ).c;
void a     ;
a < b > c;
a   (c);
a      (d);
a   ;
a   ?.();
a?.   (c);
a?.b   (d);
a?.[b]   (d);
a.b   (d);
a.b   ;
a   `c`;
a.b   `d`;
new a   ;
new a   ();
new a.b   (d);
new a         ();
new (a   )();
a   (c)   (e);
a      (d);
a         (e);
a      ;
a<b>=c;
a<b>>c;
a < b, c > d;
a          (d);
f(a < b, c > d);
f(a          (d));
f(a   , c);
[a   , c   ];
a   
c;
a   
(c);
a    ? c : d;
a    || c;
a    && c;
a        ;
a    == c;
a<b> + c;
a<b> - c;
a<b> !c;
a    in c;
a    instanceof c;
a<b> [c];
a         (c);
a          (d);
a     (c);
a    (b);
a          (c);
a       (d);
a     (c);
a     (c);
a      (b);
super1   (b);
import("a")     ;
import.meta     ;
this     ;
this .a;
(this     ).b;
null ;
undefined            ;
(function () {}     );
(class {}     );
(() => {})     ;
() => a     ;
() => ({})     ;
async () => await a     ;
a = b     ;
a = b ;
let a = b     , d = e ;
{
	let a = b            ;
}
yield1     ;
(yield1);
(a     , c     );
((a     ));
((a)     );
(a)     ;
(a, b)     ;
(a)            ;
if (a     ) {}
if (a ) {}
while (a     ) {}
switch (a     ) { case c     : }
throw a     ;
return1 ;
a     
c;
a       
c;
a     ;/c/;
a     
/c/g;
a /b/c;
a  / b;
(a     ) / c / d;
a      / c;
a        / 2;
a       / 2;
let x = a ;   
[c];
{
	let x = a ;   
	(c);
}
{
	let x = a 
	(c);
}
{
	let x = a ;   
	`c`;
}
{
	let x = a     
	++c;
}
a?.b     ;
a?.b ;
a?.b   () .d;

```

## prints {"typescript":true,"mode":"beautify"}: code

```
a as b;
a as any;
a as const;
"a" as const;
[1, 2] as const;
({ a: 1 }) as const;
a as b as c;
a as b | c;
a as b & c;
a as b[];
a as b["c"];
a as () => c;
(a as b).c;
(a as b)[c];
(a as b)();
new (a as b)();
a.b as c;
(a + b) as c;
(a as b) + c;
(a as b) === c;
a === (b as c);
(a < b) as c;
(a as b) > c;
(a as b) >= c;
(a as b) >> c;
(a as b) >>> c;
(a as b) && c;
a && (b as c);
a || (b as c) || d;
a ?? (b as c);
(a as b) ?? c;
(a as b) ? c : d;
a ? (b as c) : (d as e);
a ? (b as c extends d ? e : f) : g;
a, b as c, d;
!a as b;
typeof a as b;
(await a) as b;
-a as b;
a++ as b;
(a ** b) as c;
(a as b) ** c;
(a in b) as c;
(a as b) in c;
(a instanceof b) as c;
(a as b) instanceof c;
a satisfies b;
a satisfies b as c;
a as b satisfies c;
a as satisfies;
a satisfies as;
a as as;
as as as;
satisfies satisfies satisfies;
a;
as(b);
a;
satisfies(b);
as;
satisfies;
as = 1;
as(1);
as.b;
as[1];
satisfies(a);
f(a as b, c satisfies d);
[a as b, ...(c as d)];
({ a: b as c, ...(d as e), [f as g]: h });
`${a as b}`;
return1 as a;
throw1 as a;
a!;
a!!;
a!.b;
a!.b!.c!;
a![0];
a!();
a!(b)!;
a?.b!;
a?.b!.c;
a?.b!.c!.d;
(a?.b)!.c;
a?.[b]!.c;
a?.b!();
a?.()!.b;
a!?.b;
a![b]?.c!;
a!`b`;
new a!();
new a!.b();
a! as b;
a!++;
++a!;
a! + b!;
a! = b;
a! += b;
a != b;
a !== b;
a! == b;
a!;
a!;
b;
a;
!b;
a! = b;
(a as b) = c;
(a satisfies b) = c;
(a as b) += c;
(a as b)++;
--(a as b);
[a as b] = c;
[a!] = c;
[a as b] = c;
[a! = 1] = c;
({ a: b as c } = d);
({ a: b! } = d);
({ a: b as c } = d);
({ a: b! = 1 } = d);
for ((a as b) of c) {}
for ((a as b) of c) {}
for ((a as b) in c) {}
for (a! of b) {}
delete a!.b;
delete (a as b).c;
void a as b;
(a < b) > c;
a<b>(c);
a<b, c>(d);
a<b>;
(a<b>)?.();
a?.<b>(c);
a?.b<c>(d);
a?.[b]<c>(d);
a.b<c>(d);
a.b<c>;
a<b>`c`;
a.b<c>`d`;
new a<b>();
new a<b>();
new a.b<c>(d);
new a<b, c<d>>();
new (a<b>)();
a<b>(c)<d>(e);
a<b<c>>(d);
a<b<c<d>>>(e);
a<b<c>>;
a < b >= c;
a < b >> c;
(a < b), c > d;
a<b, c>(d);
f((a < b), c > d);
f(a<b, c>(d));
f(a<b>, c);
[a<b>, c<d>];
a<b>;
c;
a<b>(c);
a<b> ? c : d;
a<b> || c;
a<b> && c;
a<b> as c;
(a<b>) == c;
(a < b) > +c;
(a < b) > -c;
(a < b) > !c;
(a<b>) in c;
(a<b>) instanceof c;
(a < b) > [c];
a<() => b>(c);
a<{ b: c }>(d);
a<"b">(c);
a<-1>(b);
a<typeof b>(c);
a<b | c>(d);
a<b[]>(c);
a<b>(c);
a<this>(b);
super1<a>(b);
import("a") as b;
import.meta as a;
this as a;
this!.a;
(this as a).b;
null!;
undefined as any as a;
(function () {}) as a;
(class {}) as a;
(() => {}) as a;
() => a as b;
() => ({} as a);
async () => (await a) as b;
a = b as c;
a = b!;
let a = b as c, d = e!;
{
  let a = b satisfies c;
}
yield1 as a;
yield1;
a as b, c as d;
a as b;
a as b;
a as b;
(a, b) as c;
a satisfies b;
if (a as b) {}
if (a!) {}
while (a as b) {}
switch (a as b) {
  case c as d:
}
throw a as b;
return1!;
a as b;
c;
a as b;
c;
a as b;
/c/;
(a as b) / c / g;
a! / b / c;
a! / b;
(a as b) / c / d;
(a as b) / c;
(a as any) / 2;
(a as {}) / 2;
let x = a as b;
[c];
{
  let x = a as b;
  c;
}
{
  let x = a!(c);
}
{
  let x = a as b;
  `c`;
}
{
  let x = a as b;
  ++c;
}
a?.b as c;
a?.b!;
a?.b<c>()!.d;
```

## prints {"typescript":true,"mode":"minify"}: code

```
a as b;a as any;a as const;"a"as const;[1,2]as const;({a:1})as const;a as b as c;a as b|c;a as b&c;a as b[];a as b["c"];a as()=>c;(a as b).c;(a as b)[c];(a as b)();new(a as b);a.b as c;(a+b)as c;(a as b)+c;(a as b)===c;a===(b as c);(a<b)as c;(a as b)>c;(a as b)>=c;(a as b)>>c;(a as b)>>>c;(a as b)&&c;a&&(b as c);a||(b as c)||d;a??(b as c);(a as b)??c;(a as b)?c:d;a?b as c:d as e;a?b as c extends d?e:f:g;a,b as c,d;!a as b;typeof a as b;(await a)as b;-a as b;a++as b;(a**b)as c;(a as b)**c;(a in b)as c;(a as b)in c;(a instanceof b)as c;(a as b)instanceof c;a satisfies b;a satisfies b as c;a as b satisfies c;a as satisfies;a satisfies as;a as as;as as as;satisfies satisfies satisfies;a;as(b);a;satisfies(b);as;satisfies;as=1;as(1);as.b;as[1];satisfies(a);f(a as b,c satisfies d);[a as b,...c as d];({a:b as c,...d as e,[f as g]:h});`${a as b}`;return1 as a;throw1 as a;a!;a!!;a!.b;a!.b!.c!;a![0];a!();a!(b)!;a?.b!;a?.b!.c;a?.b!.c!.d;(a?.b)!.c;a?.[b]!.c;a?.b!();a?.()!.b;a!?.b;a![b]?.c!;a!`b`;new a!;new a!.b;a!as b;a!++;++a!;a!+b!;a! =b;a!+=b;a!=b;a!==b;a! ==b;a!;a!;b;a;!b;a! =b;(a as b)=c;(a satisfies b)=c;(a as b)+=c;(a as b)++;--(a as b);[a as b]=c;[a!]=c;[a as b]=c;[a! =1]=c;({a:b as c}=d);({a:b!}=d);({a:b as c}=d);({a:b! =1}=d);for((a as b)of c){}for((a as b)of c){}for((a as b)in c){}for(a!of b){}delete a!.b;delete(a as b).c;void a as b;(a<b)>c;a<b>(c);a<b,c>(d);a<b>;(a<b>)?.();a?.<b>(c);a?.b<c>(d);a?.[b]<c>(d);a.b<c>(d);a.b<c>;a<b>`c`;a.b<c>`d`;new a<b>();new a<b>();new a.b<c>(d);new a<b,c<d>>();new(a<b>);a<b>(c)<d>(e);a<b<c>>(d);a<b<c<d>>>(e);a<b<c>>;a<b>=c;a<b>>c;(a<b),c>d;a<b,c>(d);f((a<b),c>d);f(a<b,c>(d));f(a<b>,c);[a<b>,c<d>];a<b>;c;a<b>(c);a<b>?c:d;a<b>||c;a<b>&&c;a<b>as c;(a<b>)==c;(a<b)>+c;(a<b)>-c;(a<b)>!c;(a<b>)in c;(a<b>)instanceof c;(a<b)>[c];a<()=>b>(c);a<{b:c}>(d);a<"b">(c);a<-1>(b);a<typeof b>(c);a<b|c>(d);a<b[]>(c);a<b>(c);a<this>(b);super1<a>(b);import("a")as b;import.meta as a;this as a;this!.a;(this as a).b;null!;undefined as any as a;(function(){})as a;(class{})as a;(()=>{})as a;()=>a as b;()=>({}as a);async()=>(await a)as b;a=b as c;a=b!;let a=b as c,d=e!;{let a=b satisfies c}yield1 as a;yield1;a as b,c as d;a as b;a as b;a as b;(a,b)as c;a satisfies b;if(a as b){}if(a!){}while(a as b){}switch(a as b){case c as d:}throw a as b;return1!;a as b;c;a as b;c;a as b;/c/;(a as b)/c/g;a!/b/c;a!/b;(a as b)/c/d;(a as b)/c;(a as any)/2;(a as{})/2;let x=a as b;[c];{let x=a as b;c}{let x=a!(c)}{let x=a as b;`c`}{let x=a as b;++c}a?.b as c;a?.b!;a?.b<c>()!.d;
```

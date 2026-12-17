## tokenizes: tokens

```
class[0,5] name[6,8] {[9,10] }[10,11] class[12,17] name[18,20] {[21,22] comment[22,31|24,31|22,24]// }[32,33] class[34,39] name[40,42] {[43,44] comment[45,54|47,54|45,47]// }[55,56] class[57,62] name[63,65] {[66,67] comment[67,78|69,76|67,69]/* }[78,79] class[80,85] name[86,88] {[89,90] comment[90,101|92,99|90,92]/* }[102,103] class[104,109] name[110,112] {[113,114] comment[115,126|117,124|115,117]/* }[126,127] class[128,133] name[134,136] {[137,138] comment[139,150|141,148|139,141]/* }[151,152] [[154,155] class[156,161] name[162,164] {[165,166] }[166,167] ,[167,168] class[169,174] name[175,177] {[178,179] comment[179,188|181,188|179,181]// }[189,190] ,[190,191] class[192,197] name[198,200] {[201,202] comment[203,212|205,212|203,205]// }[213,214] ,[214,215] class[216,221] name[222,224] {[225,226] comment[226,237|228,235|226,228]/* }[237,238] ,[238,239] class[240,245] name[246,248] {[249,250] comment[250,261|252,259|250,252]/* }[262,263] ,[263,264] class[265,270] name[271,273] {[274,275] comment[276,287|278,285|276,278]/* }[287,288] ,[288,289] class[290,295] name[296,298] {[299,300] comment[301,312|303,310|301,303]/* }[313,314] ,[314,315] ][316,317] ;[317,318] end=319
```

## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: ClassDeclaration[0,11]
    id: Identifier[6,8] name="C1"
    body: ClassBody[9,11]
  body[1]: ClassDeclaration[12,33]
    id: Identifier[18,20] name="C2"
    body: ClassBody[21,33]
  body[2]: ClassDeclaration[34,56]
    id: Identifier[40,42] name="C3"
    body: ClassBody[43,56]
  body[3]: ClassDeclaration[57,79]
    id: Identifier[63,65] name="C4"
    body: ClassBody[66,79]
  body[4]: ClassDeclaration[80,103]
    id: Identifier[86,88] name="C5"
    body: ClassBody[89,103]
  body[5]: ClassDeclaration[104,127]
    id: Identifier[110,112] name="C6"
    body: ClassBody[113,127]
  body[6]: ClassDeclaration[128,152]
    id: Identifier[134,136] name="C7"
    body: ClassBody[137,152]
  body[7]: ExpressionStatement[154,318]
    expression: ArrayExpression[154,317]
      elements[0]: ClassExpression[156,167]
        id: Identifier[162,164] name="C1"
        body: ClassBody[165,167]
      elements[1]: ClassExpression[169,190]
        id: Identifier[175,177] name="C2"
        body: ClassBody[178,190]
      elements[2]: ClassExpression[192,214]
        id: Identifier[198,200] name="C3"
        body: ClassBody[201,214]
      elements[3]: ClassExpression[216,238]
        id: Identifier[222,224] name="C4"
        body: ClassBody[225,238]
      elements[4]: ClassExpression[240,263]
        id: Identifier[246,248] name="C5"
        body: ClassBody[249,263]
      elements[5]: ClassExpression[265,288]
        id: Identifier[271,273] name="C6"
        body: ClassBody[274,288]
      elements[6]: ClassExpression[290,314]
        id: Identifier[296,298] name="C7"
        body: ClassBody[299,314]
```

## prints {"mode":"beautify"}: code

```
class C1 {}
class C2 {}
class C3 {}
class C4 {}
class C5 {}
class C6 {}
class C7 {}

[
  class C1 {},
  class C2 {},
  class C3 {},
  class C4 {},
  class C5 {},
  class C6 {},
  class C7 {}
];
```

## prints {"mode":"minify"}: code

```
class C1{}class C2{}class C3{}class C4{}class C5{}class C6{}class C7{}[class C1{},class C2{},class C3{},class C4{},class C5{},class C6{},class C7{}];
```

## prints {"mode":"copy"}: code

```
class C1 {}
class C2 {//comment
}
class C3 {
//comment
}
class C4 {/*comment*/}
class C5 {/*comment*/
}
class C6 {
/*comment*/}
class C7 {
/*comment*/
}

[
class C1 {},
class C2 {//comment
},
class C3 {
//comment
},
class C4 {/*comment*/},
class C5 {/*comment*/
},
class C6 {
/*comment*/},
class C7 {
/*comment*/
},
];

```

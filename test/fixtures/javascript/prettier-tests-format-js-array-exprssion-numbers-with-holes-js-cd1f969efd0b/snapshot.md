## tokenizes: tokens

```
const[0,5] name[6,22] =[23,24] [[25,26] num[29,39] ,[39,40] num[43,53] ,[53,54] num[57,67] ,[67,68] comment[71,97|73,97|71,73]// ,[100,101] num[104,114] ,[114,115] ,[118,119] num[122,132] ,[132,133] ,[136,137] comment[140,165|142,165|140,142]// num[168,178] ,[178,179] ][180,181] ;[181,182] const[184,189] name[190,206] =[207,208] [[209,210] num[213,224]=9471994177 ,[224,225] num[228,239]=9471993634 ,[239,240] num[243,254]=9471992594 ,[254,255] comment[259,285|261,285|259,261]// ,[288,289] num[292,303]=9471993921 ,[303,304] ,[307,308] num[311,322]=9471993923 ,[322,323] ,[326,327] comment[331,356|333,356|331,333]// num[359,370]=9471992886 ,[370,371] ][372,373] ;[373,374] end=375
```

## parses: tree

```
Program[0,375] sourceType="module"
  body[0]: VariableDeclaration[0,182] kind="const"
    declarations: VariableDeclarator[6,181]
      id: Identifier[6,22] name="numberWithHoles1"
      init: ArrayExpression[25,181]
        elements[0]: Literal[29,39] value=7234932941 raw="7234932941"
        elements[1]: Literal[43,53] value=7234932722 raw="7234932722"
        elements[2]: Literal[57,67] value=7234932312 raw="7234932312"
        elements[3]: null
        elements[4]: Literal[104,114] value=7234932841 raw="7234932841"
        elements[5]: null
        elements[6]: Literal[122,132] value=7234932843 raw="7234932843"
        elements[7]: null
        elements[8]: Literal[168,178] value=7234932436 raw="7234932436"
  body[1]: VariableDeclaration[184,374] kind="const"
    declarations: VariableDeclarator[190,373]
      id: Identifier[190,206] name="numberWithHoles2"
      init: ArrayExpression[209,373]
        elements[0]: Literal[213,224] value=9471994177 raw="0x234932941"
        elements[1]: Literal[228,239] value=9471993634 raw="0x234932722"
        elements[2]: Literal[243,254] value=9471992594 raw="0x234932312"
        elements[3]: null
        elements[4]: Literal[292,303] value=9471993921 raw="0x234932841"
        elements[5]: null
        elements[6]: Literal[311,322] value=9471993923 raw="0x234932843"
        elements[7]: null
        elements[8]: Literal[359,370] value=9471992886 raw="0x234932436"
```

## prints {"mode":"beautify"}: code

```
const numberWithHoles1 =
  [
    7234932941,
    7234932722,
    7234932312,
    ,
    7234932841,
    ,
    7234932843,
    ,
    7234932436
  ];
const numberWithHoles2 =
  [
    9471994177,
    9471993634,
    9471992594,
    ,
    9471993921,
    ,
    9471993923,
    ,
    9471992886
  ];
```

## prints {"mode":"minify"}: code

```
const numberWithHoles1=[7234932941,7234932722,7234932312,,7234932841,,7234932843,,7234932436];const numberWithHoles2=[9471994177,9471993634,9471992594,,9471993921,,9471993923,,9471992886];
```

## prints {"mode":"copy"}: code

```
const numberWithHoles1 = [
  7234932941,
  7234932722,
  7234932312,
  // comment before a hole 1
  ,
  7234932841,
  ,
  7234932843,
  ,
  // comment after a hole 1
  7234932436,
];

const numberWithHoles2 = [
  0x234932941,
  0x234932722,
  0x234932312,

  // comment before a hole 2
  ,
  0x234932841,
  ,
  0x234932843,
  ,

  // comment after a hole 2
  0x234932436,
];

```

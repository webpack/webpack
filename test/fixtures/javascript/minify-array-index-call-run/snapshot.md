## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] [[14,15] ][15,16] ;[16,17] name[26,33] .[33,34] name[34,37] ([37,38] [[38,39] num[39,41] ,[41,42] num[43,45] ][45,46] [[46,47] num[47,48] ][48,49] )[49,50] ;[50,51] name[60,67] .[67,68] name[68,71] ([71,72] [[72,73] num[73,75] ,[75,76] num[77,79] ][79,80] [[80,81] num[81,82] ][82,83] )[83,84] ;[84,85] name[94,101] .[101,102] name[102,105] ([105,106] [[106,107] num[107,109] ,[109,110] num[111,113] ][113,114] [[114,115] num[115,116] ][116,117] )[117,118] ;[118,119] name[129,136] .[136,137] name[137,140] ([140,141] [[141,142] ...[142,145] name[145,152] ,[152,153] num[154,156] ,[156,157] num[158,160] ][160,161] [[161,162] num[162,163] ][163,164] )[164,165] ;[165,166] name[175,182] .[182,183] name[183,186] ([186,187] [[187,188] ...[188,191] name[191,198] ,[198,199] num[200,202] ,[202,203] num[204,206] ][206,207] [[207,208] num[208,209] ][209,210] )[210,211] ;[211,212] name[221,228] .[228,229] name[229,232] ([232,233] [[233,234] ...[234,237] name[237,244] ,[244,245] num[246,248] ,[248,249] num[250,252] ][252,253] [[253,254] num[254,255] ][255,256] )[256,257] ;[257,258] name[268,275] .[275,276] name[276,279] ([279,280] [[280,281] num[281,283] ,[283,284] ...[285,288] name[288,295] ,[295,296] num[297,299] ][299,300] [[300,301] num[301,302] ][302,303] )[303,304] ;[304,305] name[314,321] .[321,322] name[322,325] ([325,326] [[326,327] num[327,329] ,[329,330] ...[331,334] name[334,341] ,[341,342] num[343,345] ][345,346] [[346,347] num[347,348] ][348,349] )[349,350] ;[350,351] name[360,367] .[367,368] name[368,371] ([371,372] [[372,373] num[373,375] ,[375,376] ...[377,380] name[380,387] ,[387,388] num[389,391] ][391,392] [[392,393] num[393,394] ][394,395] )[395,396] ;[396,397] name[407,414] .[414,415] name[415,418] ([418,419] [[419,420] num[420,422] ,[422,423] num[424,426] ,[426,427] ...[428,431] name[431,438] ][438,439] [[439,440] num[440,441] ][441,442] )[442,443] ;[443,444] name[453,460] .[460,461] name[461,464] ([464,465] [[465,466] num[466,468] ,[468,469] num[470,472] ,[472,473] ...[474,477] name[477,484] ][484,485] [[485,486] num[486,487] ][487,488] )[488,489] ;[489,490] name[499,506] .[506,507] name[507,510] ([510,511] [[511,512] num[512,514] ,[514,515] num[516,518] ,[518,519] ...[520,523] name[523,530] ][530,531] [[531,532] num[532,533] ][533,534] )[534,535] ;[535,536] end=537
```

## parses: tree

```
Program[0,537] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,11] name="nothing"
      init: ArrayExpression[14,16]
  body[1]: ExpressionStatement[26,51]
    expression: CallExpression[26,50]
      callee: MemberExpression[26,37]
        object: Identifier[26,33] name="console"
        property: Identifier[34,37] name="log"
      arguments: MemberExpression[38,49] computed
        object: ArrayExpression[38,46]
          elements[0]: Literal[39,41] value=10 raw="10"
          elements[1]: Literal[43,45] value=20 raw="20"
        property: Literal[47,48] value=0 raw="0"
  body[2]: ExpressionStatement[60,85]
    expression: CallExpression[60,84]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments: MemberExpression[72,83] computed
        object: ArrayExpression[72,80]
          elements[0]: Literal[73,75] value=10 raw="10"
          elements[1]: Literal[77,79] value=20 raw="20"
        property: Literal[81,82] value=1 raw="1"
  body[3]: ExpressionStatement[94,119]
    expression: CallExpression[94,118]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: MemberExpression[106,117] computed
        object: ArrayExpression[106,114]
          elements[0]: Literal[107,109] value=10 raw="10"
          elements[1]: Literal[111,113] value=20 raw="20"
        property: Literal[115,116] value=2 raw="2"
  body[4]: ExpressionStatement[129,166]
    expression: CallExpression[129,165]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments: MemberExpression[141,164] computed
        object: ArrayExpression[141,161]
          elements[0]: SpreadElement[142,152]
            argument: Identifier[145,152] name="nothing"
          elements[1]: Literal[154,156] value=10 raw="10"
          elements[2]: Literal[158,160] value=20 raw="20"
        property: Literal[162,163] value=0 raw="0"
  body[5]: ExpressionStatement[175,212]
    expression: CallExpression[175,211]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments: MemberExpression[187,210] computed
        object: ArrayExpression[187,207]
          elements[0]: SpreadElement[188,198]
            argument: Identifier[191,198] name="nothing"
          elements[1]: Literal[200,202] value=10 raw="10"
          elements[2]: Literal[204,206] value=20 raw="20"
        property: Literal[208,209] value=1 raw="1"
  body[6]: ExpressionStatement[221,258]
    expression: CallExpression[221,257]
      callee: MemberExpression[221,232]
        object: Identifier[221,228] name="console"
        property: Identifier[229,232] name="log"
      arguments: MemberExpression[233,256] computed
        object: ArrayExpression[233,253]
          elements[0]: SpreadElement[234,244]
            argument: Identifier[237,244] name="nothing"
          elements[1]: Literal[246,248] value=10 raw="10"
          elements[2]: Literal[250,252] value=20 raw="20"
        property: Literal[254,255] value=2 raw="2"
  body[7]: ExpressionStatement[268,305]
    expression: CallExpression[268,304]
      callee: MemberExpression[268,279]
        object: Identifier[268,275] name="console"
        property: Identifier[276,279] name="log"
      arguments: MemberExpression[280,303] computed
        object: ArrayExpression[280,300]
          elements[0]: Literal[281,283] value=10 raw="10"
          elements[1]: SpreadElement[285,295]
            argument: Identifier[288,295] name="nothing"
          elements[2]: Literal[297,299] value=20 raw="20"
        property: Literal[301,302] value=0 raw="0"
  body[8]: ExpressionStatement[314,351]
    expression: CallExpression[314,350]
      callee: MemberExpression[314,325]
        object: Identifier[314,321] name="console"
        property: Identifier[322,325] name="log"
      arguments: MemberExpression[326,349] computed
        object: ArrayExpression[326,346]
          elements[0]: Literal[327,329] value=10 raw="10"
          elements[1]: SpreadElement[331,341]
            argument: Identifier[334,341] name="nothing"
          elements[2]: Literal[343,345] value=20 raw="20"
        property: Literal[347,348] value=1 raw="1"
  body[9]: ExpressionStatement[360,397]
    expression: CallExpression[360,396]
      callee: MemberExpression[360,371]
        object: Identifier[360,367] name="console"
        property: Identifier[368,371] name="log"
      arguments: MemberExpression[372,395] computed
        object: ArrayExpression[372,392]
          elements[0]: Literal[373,375] value=10 raw="10"
          elements[1]: SpreadElement[377,387]
            argument: Identifier[380,387] name="nothing"
          elements[2]: Literal[389,391] value=20 raw="20"
        property: Literal[393,394] value=2 raw="2"
  body[10]: ExpressionStatement[407,444]
    expression: CallExpression[407,443]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments: MemberExpression[419,442] computed
        object: ArrayExpression[419,439]
          elements[0]: Literal[420,422] value=10 raw="10"
          elements[1]: Literal[424,426] value=20 raw="20"
          elements[2]: SpreadElement[428,438]
            argument: Identifier[431,438] name="nothing"
        property: Literal[440,441] value=0 raw="0"
  body[11]: ExpressionStatement[453,490]
    expression: CallExpression[453,489]
      callee: MemberExpression[453,464]
        object: Identifier[453,460] name="console"
        property: Identifier[461,464] name="log"
      arguments: MemberExpression[465,488] computed
        object: ArrayExpression[465,485]
          elements[0]: Literal[466,468] value=10 raw="10"
          elements[1]: Literal[470,472] value=20 raw="20"
          elements[2]: SpreadElement[474,484]
            argument: Identifier[477,484] name="nothing"
        property: Literal[486,487] value=1 raw="1"
  body[12]: ExpressionStatement[499,536]
    expression: CallExpression[499,535]
      callee: MemberExpression[499,510]
        object: Identifier[499,506] name="console"
        property: Identifier[507,510] name="log"
      arguments: MemberExpression[511,534] computed
        object: ArrayExpression[511,531]
          elements[0]: Literal[512,514] value=10 raw="10"
          elements[1]: Literal[516,518] value=20 raw="20"
          elements[2]: SpreadElement[520,530]
            argument: Identifier[523,530] name="nothing"
        property: Literal[532,533] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var nothing = [];
console.log([10, 20][0]);
console.log([10, 20][1]);
console.log([10, 20][2]);

console.log([...nothing, 10, 20][0]);
console.log([...nothing, 10, 20][1]);
console.log([...nothing, 10, 20][2]);

console.log([10, ...nothing, 20][0]);
console.log([10, ...nothing, 20][1]);
console.log([10, ...nothing, 20][2]);

console.log([10, 20, ...nothing][0]);
console.log([10, 20, ...nothing][1]);
console.log([10, 20, ...nothing][2]);
```

## prints {"mode":"minify"}: code

```
var nothing=[];console.log([10,20][0]);console.log([10,20][1]);console.log([10,20][2]);console.log([...nothing,10,20][0]);console.log([...nothing,10,20][1]);console.log([...nothing,10,20][2]);console.log([10,...nothing,20][0]);console.log([10,...nothing,20][1]);console.log([10,...nothing,20][2]);console.log([10,20,...nothing][0]);console.log([10,20,...nothing][1]);console.log([10,20,...nothing][2]);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var nothing=[];console.log(10);console.log(20);console.log(void 0);console.log([...nothing,10,20][0]);console.log([...nothing,10,20][1]);console.log([...nothing,10,20][2]);console.log([10,...nothing,20][0]);console.log([10,...nothing,20][1]);console.log([10,...nothing,20][2]);console.log([10,20,...nothing][0]);console.log([10,20,...nothing][1]);console.log([10,20,...nothing][2]);
```

## prints {"mode":"copy"}: code

```
var nothing = [];
        console.log([10, 20][0]);
        console.log([10, 20][1]);
        console.log([10, 20][2]);

        console.log([...nothing, 10, 20][0]);
        console.log([...nothing, 10, 20][1]);
        console.log([...nothing, 10, 20][2]);

        console.log([10, ...nothing, 20][0]);
        console.log([10, ...nothing, 20][1]);
        console.log([10, ...nothing, 20][2]);

        console.log([10, 20, ...nothing][0]);
        console.log([10, 20, ...nothing][1]);
        console.log([10, 20, ...nothing][2]);

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
var nothing=[];console.log(10);console.log(20);console.log(void 0);console.log([...nothing,10,20][0]);console.log([...nothing,10,20][1]);console.log([...nothing,10,20][2]);console.log([10,...nothing,20][0]);console.log([10,...nothing,20][1]);console.log([10,...nothing,20][2]);console.log([10,20,...nothing][0]);console.log([10,20,...nothing][1]);console.log([10,20,...nothing][2]);
```

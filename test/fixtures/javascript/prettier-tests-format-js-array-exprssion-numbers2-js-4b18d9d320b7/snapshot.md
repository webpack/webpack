## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] [[17,18] num[21,31] ,[31,32] num[35,45] ,[45,46] num[49,59] ,[59,60] num[63,73] ,[73,74] ][75,76] ;[76,77] const[79,84] name[85,93] =[94,95] [[96,97] num[100,110] ,[110,111] num[114,124] ,[124,125] num[128,138] ,[138,139] num[142,152] ,[152,153] num[156,166] ,[166,167] num[170,180] ,[180,181] num[184,194] ,[194,195] num[198,208] ,[208,209] num[212,222] ,[222,223] ][224,225] ;[225,226] const[228,233] name[234,242] =[243,244] [[245,246] num[249,259] ,[259,260] num[263,273] ,[273,274] num[277,287] ,[287,288] num[291,301] ,[301,302] num[305,315] ,[315,316] num[319,329] ,[329,330] num[333,343] ,[343,344] num[348,358] ,[358,359] num[362,372] ,[372,373] ][374,375] ;[375,376] const[378,383] name[384,392] =[393,394] [[395,396] num[399,409] ,[409,410] num[413,423] ,[423,424] num[427,437] ,[437,438] num[441,451] ,[451,452] num[455,465] ,[465,466] num[469,479] ,[479,480] comment[483,495|485,495|483,485]// num[498,508] ,[508,509] num[513,523] ,[523,524] comment[528,540|530,540|528,530]// num[543,553] ,[553,554] comment[557,569|559,569|557,559]// ][570,571] ;[571,572] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: VariableDeclaration[0,77] kind="const"
    declarations: VariableDeclarator[6,76]
      id: Identifier[6,14] name="userIds1"
      init: ArrayExpression[17,76]
        elements[0]: Literal[21,31] value=7234932941 raw="7234932941"
        elements[1]: Literal[35,45] value=7234932722 raw="7234932722"
        elements[2]: Literal[49,59] value=7234932312 raw="7234932312"
        elements[3]: Literal[63,73] value=7234932933 raw="7234932933"
  body[1]: VariableDeclaration[79,226] kind="const"
    declarations: VariableDeclarator[85,225]
      id: Identifier[85,93] name="userIds2"
      init: ArrayExpression[96,225]
        elements[0]: Literal[100,110] value=7234932941 raw="7234932941"
        elements[1]: Literal[114,124] value=7234932722 raw="7234932722"
        elements[2]: Literal[128,138] value=7234932312 raw="7234932312"
        elements[3]: Literal[142,152] value=7234932933 raw="7234932933"
        elements[4]: Literal[156,166] value=7234932841 raw="7234932841"
        elements[5]: Literal[170,180] value=7234932166 raw="7234932166"
        elements[6]: Literal[184,194] value=7234932843 raw="7234932843"
        elements[7]: Literal[198,208] value=7234932978 raw="7234932978"
        elements[8]: Literal[212,222] value=7234932436 raw="7234932436"
  body[2]: VariableDeclaration[228,376] kind="const"
    declarations: VariableDeclarator[234,375]
      id: Identifier[234,242] name="userIds3"
      init: ArrayExpression[245,375]
        elements[0]: Literal[249,259] value=7234932941 raw="7234932941"
        elements[1]: Literal[263,273] value=7234932722 raw="7234932722"
        elements[2]: Literal[277,287] value=7234932312 raw="7234932312"
        elements[3]: Literal[291,301] value=7234932933 raw="7234932933"
        elements[4]: Literal[305,315] value=7234932841 raw="7234932841"
        elements[5]: Literal[319,329] value=7234932166 raw="7234932166"
        elements[6]: Literal[333,343] value=7234932843 raw="7234932843"
        elements[7]: Literal[348,358] value=7234932978 raw="7234932978"
        elements[8]: Literal[362,372] value=7234932436 raw="7234932436"
  body[3]: VariableDeclaration[378,572] kind="const"
    declarations: VariableDeclarator[384,571]
      id: Identifier[384,392] name="userIds4"
      init: ArrayExpression[395,571]
        elements[0]: Literal[399,409] value=7234932941 raw="7234932941"
        elements[1]: Literal[413,423] value=7234932722 raw="7234932722"
        elements[2]: Literal[427,437] value=7234932312 raw="7234932312"
        elements[3]: Literal[441,451] value=7234932933 raw="7234932933"
        elements[4]: Literal[455,465] value=7234932841 raw="7234932841"
        elements[5]: Literal[469,479] value=7234932166 raw="7234932166"
        elements[6]: Literal[498,508] value=7234932843 raw="7234932843"
        elements[7]: Literal[513,523] value=7234932978 raw="7234932978"
        elements[8]: Literal[543,553] value=7234932436 raw="7234932436"
```

## prints {"mode":"beautify"}: code

```
const userIds1 = [7234932941, 7234932722, 7234932312, 7234932933];
const userIds2 =
  [
    7234932941,
    7234932722,
    7234932312,
    7234932933,
    7234932841,
    7234932166,
    7234932843,
    7234932978,
    7234932436
  ];
const userIds3 =
  [
    7234932941,
    7234932722,
    7234932312,
    7234932933,
    7234932841,
    7234932166,
    7234932843,
    7234932978,
    7234932436
  ];
const userIds4 =
  [
    7234932941,
    7234932722,
    7234932312,
    7234932933,
    7234932841,
    7234932166,
    7234932843,
    7234932978,
    7234932436
  ];
```

## prints {"mode":"minify"}: code

```
const userIds1=[7234932941,7234932722,7234932312,7234932933];const userIds2=[7234932941,7234932722,7234932312,7234932933,7234932841,7234932166,7234932843,7234932978,7234932436];const userIds3=[7234932941,7234932722,7234932312,7234932933,7234932841,7234932166,7234932843,7234932978,7234932436];const userIds4=[7234932941,7234932722,7234932312,7234932933,7234932841,7234932166,7234932843,7234932978,7234932436];
```

## prints {"mode":"copy"}: code

```
const userIds1 = [
  7234932941,
  7234932722,
  7234932312,
  7234932933,
];

const userIds2 = [
  7234932941,
  7234932722,
  7234932312,
  7234932933,
  7234932841,
  7234932166,
  7234932843,
  7234932978,
  7234932436,
];

const userIds3 = [
  7234932941,
  7234932722,
  7234932312,
  7234932933,
  7234932841,
  7234932166,
  7234932843,

  7234932978,
  7234932436,
];

const userIds4 = [
  7234932941,
  7234932722,
  7234932312,
  7234932933,
  7234932841,
  7234932166,
  // comment 1
  7234932843,

  7234932978,

  // comment 2
  7234932436,
  // comment 3
];


```

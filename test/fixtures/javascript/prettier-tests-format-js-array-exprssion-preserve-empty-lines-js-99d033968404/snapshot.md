## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[9,10] ,[10,11] num[14,15] ,[15,16] num[20,21] ,[21,22] num[27,28] ,[28,29] ][32,33] name[35,36] =[37,38] [[39,40] num[43,46] ,[46,47] ([51,52] num[52,55] )[55,56] ,[59,60] num[64,67] ,[70,71] num[75,76] ,[79,80] num[83,84] ,[84,85] num[86,87] ][88,89] name[91,92] =[93,94] [[95,96] string[99,106|100,105]="apple" ,[106,107] string[110,118|111,117]="banana" ,[118,119] string[122,133|123,132]="blueberry" ,[133,134] string[138,143|139,142]="red" ,[143,144] string[147,153|148,152]="blue" ,[156,157] string[160,168|161,167]="yellow" ,[168,169] string[173,183|174,182]="broccoli" ,[183,184] string[187,195|188,194]="celery" ,[195,196] string[199,208|200,207]="lettuce" ,[211,212] string[216,223|217,222]="green" ,[226,227] string[230,237|231,236]="green" ,[237,238] string[241,248|242,247]="green" ,[248,249] comment[253,261|255,261|253,255]// string[264,269|265,268]="egg" ,[269,270] comment[273,287|275,287|273,275]// string[290,299|291,298]="big egg" comment[302,319|304,319|302,304]// ,[322,323] string[326,336|327,335]="huge egg" ,[339,340] comment[344,356|346,356|344,346]// string[359,368|360,367]="lasagna" ][370,371] name[373,374] =[375,376] [[377,378] name[381,382] ,[382,383] name[387,388] comment[389,391|391,391|389,391]// ][392,393] name[395,396] =[397,398] [[399,400] ([403,404] name[404,405] )[405,406] ,[406,407] name[411,412] ,[412,413] comment[414,416|416,416|414,416]// ][417,418] ;[418,419] name[421,422] =[423,424] [[425,426] ([429,430] ([430,431] ([431,432] ([432,433] ([433,434] name[439,440] =[441,442] name[443,444] comment[444,457|446,455|444,446]/* )[457,458] )[458,459] comment[459,472|461,470|459,461]/* )[472,473] )[473,474] )[474,475] ,[475,476] name[480,481] comment[482,484|484,484|482,484]// ][485,486] name[488,489] =[490,491] [[492,493] ([496,497] ([497,498] ([498,499] ([499,500] ([500,501] ([506,507] name[507,508] =[509,510] name[511,512] )[512,513] comment[513,526|515,524|513,515]/* )[526,527] )[527,528] comment[528,541|530,539|528,530]/* )[541,542] )[542,543] )[543,544] ,[544,545] name[549,550] comment[551,553|553,553|551,553]// ][554,555] name[557,558] =[559,560] [[561,562] ([565,566] name[566,567] =[567,568] name[568,569] )[573,574] ,[574,575] name[578,579] ,[579,580] comment[581,583|583,583|581,583]// ][584,585] ;[585,586] end=587
```

## parses: tree

```
Program[0,587] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: AssignmentExpression[0,33] operator="="
      left: Identifier[0,1] name="a"
      right: ArrayExpression[4,33]
        elements[0]: Literal[9,10] value=1 raw="1"
        elements[1]: Literal[14,15] value=2 raw="2"
        elements[2]: Literal[20,21] value=3 raw="3"
        elements[3]: Literal[27,28] value=4 raw="4"
  body[1]: ExpressionStatement[35,89]
    expression: AssignmentExpression[35,89] operator="="
      left: Identifier[35,36] name="b"
      right: ArrayExpression[39,89]
        elements[0]: Literal[43,46] value=100 raw="100"
        elements[1]: Literal[52,55] value=200 raw="200"
        elements[2]: Literal[64,67] value=300 raw="300"
        elements[3]: Literal[75,76] value=1 raw="1"
        elements[4]: Literal[83,84] value=2 raw="2"
        elements[5]: Literal[86,87] value=3 raw="3"
  body[2]: ExpressionStatement[91,371]
    expression: AssignmentExpression[91,371] operator="="
      left: Identifier[91,92] name="c"
      right: ArrayExpression[95,371]
        elements[0]: Literal[99,106] value="apple" raw="\"apple\""
        elements[1]: Literal[110,118] value="banana" raw="\"banana\""
        elements[2]: Literal[122,133] value="blueberry" raw="\"blueberry\""
        elements[3]: Literal[138,143] value="red" raw="\"red\""
        elements[4]: Literal[147,153] value="blue" raw="\"blue\""
        elements[5]: Literal[160,168] value="yellow" raw="\"yellow\""
        elements[6]: Literal[173,183] value="broccoli" raw="\"broccoli\""
        elements[7]: Literal[187,195] value="celery" raw="\"celery\""
        elements[8]: Literal[199,208] value="lettuce" raw="\"lettuce\""
        elements[9]: Literal[216,223] value="green" raw="\"green\""
        elements[10]: Literal[230,237] value="green" raw="\"green\""
        elements[11]: Literal[241,248] value="green" raw="\"green\""
        elements[12]: Literal[264,269] value="egg" raw="\"egg\""
        elements[13]: Literal[290,299] value="big egg" raw="\"big egg\""
        elements[14]: Literal[326,336] value="huge egg" raw="\"huge egg\""
        elements[15]: Literal[359,368] value="lasagna" raw="\"lasagna\""
  body[3]: ExpressionStatement[373,393]
    expression: AssignmentExpression[373,393] operator="="
      left: Identifier[373,374] name="_"
      right: ArrayExpression[377,393]
        elements[0]: Identifier[381,382] name="a"
        elements[1]: Identifier[387,388] name="b"
  body[4]: ExpressionStatement[395,419]
    expression: AssignmentExpression[395,418] operator="="
      left: Identifier[395,396] name="_"
      right: ArrayExpression[399,418]
        elements[0]: Identifier[404,405] name="a"
        elements[1]: Identifier[411,412] name="b"
  body[5]: ExpressionStatement[421,486]
    expression: AssignmentExpression[421,486] operator="="
      left: Identifier[421,422] name="_"
      right: ArrayExpression[425,486]
        elements[0]: AssignmentExpression[439,444] operator="="
          left: Identifier[439,440] name="a"
          right: Identifier[443,444] name="b"
        elements[1]: Identifier[480,481] name="c"
  body[6]: ExpressionStatement[488,555]
    expression: AssignmentExpression[488,555] operator="="
      left: Identifier[488,489] name="_"
      right: ArrayExpression[492,555]
        elements[0]: AssignmentExpression[507,512] operator="="
          left: Identifier[507,508] name="a"
          right: Identifier[511,512] name="b"
        elements[1]: Identifier[549,550] name="c"
  body[7]: ExpressionStatement[557,586]
    expression: AssignmentExpression[557,585] operator="="
      left: Identifier[557,558] name="_"
      right: ArrayExpression[561,585]
        elements[0]: AssignmentExpression[566,569] operator="="
          left: Identifier[566,567] name="a"
          right: Identifier[568,569] name="b"
        elements[1]: Identifier[578,579] name="b"
```

## prints {"mode":"beautify"}: code

```
a = [1, 2, 3, 4];
b = [100, 200, 300, 1, 2, 3];
c =
  [
    "apple",
    "banana",
    "blueberry",
    "red",
    "blue",
    "yellow",
    "broccoli",
    "celery",
    "lettuce",
    "green",
    "green",
    "green",
    "egg",
    "big egg",
    "huge egg",
    "lasagna"
  ];
_ = [a, b];
_ = [a, b];
_ = [a = b, c];
_ = [a = b, c];
_ = [a = b, b];
```

## prints {"mode":"minify"}: code

```
a=[1,2,3,4];b=[100,200,300,1,2,3];c=["apple","banana","blueberry","red","blue","yellow","broccoli","celery","lettuce","green","green","green","egg","big egg","huge egg","lasagna"];_=[a,b];_=[a,b];_=[a=b,c];_=[a=b,c];_=[a=b,b];
```

## prints {"mode":"copy"}: code

```
a = [

  1,
  2,

  3,


  4,


]

b = [
  100,

  (200)
  ,

  300
  ,

  1
  ,
  2, 3
]

c = [
  "apple",
  "banana",
  "blueberry",

  "red",
  "blue"
  ,
  "yellow",

  "broccoli",
  "celery",
  "lettuce"
  ,

  "green"
  ,
  "green",
  "green",

  //an egg
  "egg",
  //a bigger egg
  "big egg"
  //the biggest egg
  ,
  "huge egg"
  ,

  //not an egg
  "lasagna"

]

_ = [
  a,

  b //
]

_ = [
  (a),

  b, //
];

_ = [
  (((((
    a = b/* comment */))/* comment */))),

  c //
]

_ = [
  (((((
    (a = b)/* comment */))/* comment */))),

  c //
]

_ = [
  (a=b

  ),
  b, //
];

```

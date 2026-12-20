## tokenizes: tokens

```
([0,1] name[1,2] ?[3,4] name[5,6] :[7,8] name[9,10] )[10,11] .[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] ([18,19] name[19,20] ?[21,22] name[23,24] :[25,26] name[27,28] )[28,29] .[29,30] name[30,31] ([31,32] )[32,33] .[33,34] name[34,35] ([35,36] )[36,37] ;[37,38] ([40,41] name[41,42] ?[43,44] name[45,46] :[47,48] name[49,50] )[50,51] .[51,52] name[52,53] ([53,54] )[54,55] .[55,56] name[56,57] ([57,58] )[58,59] .[59,60] name[60,61] ([61,62] )[62,63] ;[63,64] ([66,67] name[67,72] ?[75,76] name[77,83] .[83,84] name[84,96] ([96,97] this[97,101] .[101,102] name[102,113] )[113,114] :[117,118] name[119,125] .[125,126] name[126,138] ([138,139] this[139,143] .[143,144] name[144,155] )[155,156] )[156,157] .[158,159] name[159,162] ([162,163] )[163,164] ;[164,165] ([167,168] name[168,173] ?[176,177] name[178,184] .[184,185] name[185,197] ([197,198] this[198,202] .[202,203] name[203,214] )[214,215] :[218,219] name[220,226] .[226,227] name[227,239] ([239,240] this[240,244] .[244,245] name[245,256] )[256,257] )[257,258] .[259,260] name[260,263] ([263,264] )[264,265] .[265,266] name[266,272] ([272,273] )[273,274] ;[274,275] ([277,278] name[278,283] ?[286,287] name[288,294] .[294,295] name[295,307] ([307,308] this[308,312] .[312,313] name[313,324] )[324,325] :[328,329] name[330,336] .[336,337] name[337,349] ([349,350] name[350,361] )[361,362] )[362,363] .[364,365] name[365,368] ([368,369] )[369,370] ;[370,371] name[373,379] [[379,380] name[380,385] ?[388,389] name[390,396] .[396,397] name[397,409] ([409,410] this[410,414] .[414,415] name[415,426] )[426,427] :[430,431] name[432,438] .[438,439] name[439,451] ([451,452] name[452,463] )[463,464] ][464,465] .[466,467] name[467,470] ([470,471] )[471,472] ;[472,473] end=474
```

## parses: tree

```
Program[0,474] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: CallExpression[0,15]
      callee: MemberExpression[0,13]
        object: ConditionalExpression[1,10]
          test: Identifier[1,2] name="a"
          consequent: Identifier[5,6] name="b"
          alternate: Identifier[9,10] name="c"
        property: Identifier[12,13] name="d"
  body[1]: ExpressionStatement[18,38]
    expression: CallExpression[18,37]
      callee: MemberExpression[18,35]
        object: CallExpression[18,33]
          callee: MemberExpression[18,31]
            object: ConditionalExpression[19,28]
              test: Identifier[19,20] name="a"
              consequent: Identifier[23,24] name="b"
              alternate: Identifier[27,28] name="c"
            property: Identifier[30,31] name="d"
        property: Identifier[34,35] name="e"
  body[2]: ExpressionStatement[40,64]
    expression: CallExpression[40,63]
      callee: MemberExpression[40,61]
        object: CallExpression[40,59]
          callee: MemberExpression[40,57]
            object: CallExpression[40,55]
              callee: MemberExpression[40,53]
                object: ConditionalExpression[41,50]
                  test: Identifier[41,42] name="a"
                  consequent: Identifier[45,46] name="b"
                  alternate: Identifier[49,50] name="c"
                property: Identifier[52,53] name="d"
            property: Identifier[56,57] name="e"
        property: Identifier[60,61] name="f"
  body[3]: ExpressionStatement[66,165]
    expression: CallExpression[66,164]
      callee: MemberExpression[66,162]
        object: ConditionalExpression[67,156]
          test: Identifier[67,72] name="valid"
          consequent: CallExpression[77,114]
            callee: MemberExpression[77,96]
              object: Identifier[77,83] name="helper"
              property: Identifier[84,96] name="responseBody"
            arguments: MemberExpression[97,113]
              object: ThisExpression[97,101]
              property: Identifier[102,113] name="currentUser"
          alternate: CallExpression[119,156]
            callee: MemberExpression[119,138]
              object: Identifier[119,125] name="helper"
              property: Identifier[126,138] name="responseBody"
            arguments: MemberExpression[139,155]
              object: ThisExpression[139,143]
              property: Identifier[144,155] name="defaultUser"
        property: Identifier[159,162] name="map"
  body[4]: ExpressionStatement[167,275]
    expression: CallExpression[167,274]
      callee: MemberExpression[167,272]
        object: CallExpression[167,265]
          callee: MemberExpression[167,263]
            object: ConditionalExpression[168,257]
              test: Identifier[168,173] name="valid"
              consequent: CallExpression[178,215]
                callee: MemberExpression[178,197]
                  object: Identifier[178,184] name="helper"
                  property: Identifier[185,197] name="responseBody"
                arguments: MemberExpression[198,214]
                  object: ThisExpression[198,202]
                  property: Identifier[203,214] name="currentUser"
              alternate: CallExpression[220,257]
                callee: MemberExpression[220,239]
                  object: Identifier[220,226] name="helper"
                  property: Identifier[227,239] name="responseBody"
                arguments: MemberExpression[240,256]
                  object: ThisExpression[240,244]
                  property: Identifier[245,256] name="defaultUser"
            property: Identifier[260,263] name="map"
        property: Identifier[266,272] name="filter"
  body[5]: ExpressionStatement[277,371]
    expression: CallExpression[277,370]
      callee: MemberExpression[277,368]
        object: ConditionalExpression[278,362]
          test: Identifier[278,283] name="valid"
          consequent: CallExpression[288,325]
            callee: MemberExpression[288,307]
              object: Identifier[288,294] name="helper"
              property: Identifier[295,307] name="responseBody"
            arguments: MemberExpression[308,324]
              object: ThisExpression[308,312]
              property: Identifier[313,324] name="currentUser"
          alternate: CallExpression[330,362]
            callee: MemberExpression[330,349]
              object: Identifier[330,336] name="helper"
              property: Identifier[337,349] name="responseBody"
            arguments: Identifier[350,361] name="defaultUser"
        property: Identifier[365,368] name="map"
  body[6]: ExpressionStatement[373,473]
    expression: CallExpression[373,472]
      callee: MemberExpression[373,470]
        object: MemberExpression[373,465] computed
          object: Identifier[373,379] name="object"
          property: ConditionalExpression[380,464]
            test: Identifier[380,385] name="valid"
            consequent: CallExpression[390,427]
              callee: MemberExpression[390,409]
                object: Identifier[390,396] name="helper"
                property: Identifier[397,409] name="responseBody"
              arguments: MemberExpression[410,426]
                object: ThisExpression[410,414]
                property: Identifier[415,426] name="currentUser"
            alternate: CallExpression[432,464]
              callee: MemberExpression[432,451]
                object: Identifier[432,438] name="helper"
                property: Identifier[439,451] name="responseBody"
              arguments: Identifier[452,463] name="defaultUser"
        property: Identifier[467,470] name="map"
```

## prints {"mode":"beautify"}: code

```
(a ? b : c).d();

(a ? b : c).d().e();

(a ? b : c).d().e().f();

(
  valid ? helper.responseBody(this.currentUser) : helper.responseBody(
    this.defaultUser
  )
).map();

(
  valid ? helper.responseBody(this.currentUser) : helper.responseBody(
    this.defaultUser
  )
).map()
  .filter();

(
  valid ? helper.responseBody(this.currentUser) : helper.responseBody(
    defaultUser
  )
).map();

object[
  valid ? helper.responseBody(this.currentUser) : helper.responseBody(
    defaultUser
  )
]
  .map();
```

## prints {"mode":"minify"}: code

```
(a?b:c).d();(a?b:c).d().e();(a?b:c).d().e().f();(valid?helper.responseBody(this.currentUser):helper.responseBody(this.defaultUser)).map();(valid?helper.responseBody(this.currentUser):helper.responseBody(this.defaultUser)).map().filter();(valid?helper.responseBody(this.currentUser):helper.responseBody(defaultUser)).map();object[valid?helper.responseBody(this.currentUser):helper.responseBody(defaultUser)].map();
```

## prints {"mode":"copy"}: code

```
(a ? b : c).d();

(a ? b : c).d().e();

(a ? b : c).d().e().f();

(valid
  ? helper.responseBody(this.currentUser)
  : helper.responseBody(this.defaultUser))
.map();

(valid
  ? helper.responseBody(this.currentUser)
  : helper.responseBody(this.defaultUser))
.map().filter();

(valid
  ? helper.responseBody(this.currentUser)
  : helper.responseBody(defaultUser))
.map();

object[valid
  ? helper.responseBody(this.currentUser)
  : helper.responseBody(defaultUser)]
.map();

```

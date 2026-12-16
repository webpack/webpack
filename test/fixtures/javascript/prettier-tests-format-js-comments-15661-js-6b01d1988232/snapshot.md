## tokenizes: tokens

```
!/~[0,1] ([1,2] name[7,8] ||[9,11] comment[12,18|14,18|12,14]// name[23,24] ||[25,27] comment[28,34|30,34|28,30]// name[39,40] comment[41,64|43,62|41,43]/* )[65,66] !/~[68,69] ([69,70] name[75,80] ||[81,83] comment[84,90|86,90|84,86]// name[95,100] ||[101,103] comment[104,110|106,110|104,106]// name[115,120] comment[121,127|123,127|121,123]// )[128,129] ;[129,130] !/~[132,133] ([133,134] name[139,140] &&[141,143] comment[144,152|146,152|144,146]// name[157,158] ||[159,161] comment[162,170|164,170|162,164]// name[175,176] comment[177,187|179,187|177,179]// )[188,189] ;[189,190] !/~[192,193] ([193,194] name[199,200] ||[201,203] comment[204,210|206,210|204,206]// ([215,216] name[216,217] &&[218,220] name[221,222] )[222,223] comment[224,230|226,230|224,226]// )[231,232] ;[232,233] !/~[235,236] ([236,237] name[242,243] ||[244,246] comment[247,265|249,265|247,249]// ([270,271] name[271,272] ||[273,275] name[276,277] )[277,278] comment[279,298|281,298|279,281]// ||[303,305] name[306,307] comment[308,326|310,326|308,310]// )[327,328] ;[328,329] void[331,335] ([335,336] name[341,342] &&[343,345] comment[346,354|348,354|346,348]// name[359,360] ||[361,363] comment[364,373|366,373|364,366]// name[378,379] &&[380,382] comment[383,391|385,391|383,385]// name[396,397] comment[398,407|400,407|398,400]// )[408,409] ;[409,410] void[412,416] ([416,417] name[422,427] ||[428,430] comment[431,437|433,437|431,433]// name[442,447] &&[448,450] comment[451,457|453,457|451,453]// name[462,467] ||[468,470] comment[471,477|473,477|471,473]// name[482,487] comment[488,494|490,494|488,490]// )[495,496] ;[496,497] !/~[499,500] ([500,501] ([506,507] name[507,512] &&[513,515] name[516,521] )[521,522] ||[523,525] comment[526,540|528,540|526,528]// ([545,546] name[546,551] ||[552,554] name[555,560] )[560,561] comment[562,576|564,576|562,564]// )[577,578] ;[578,579] !/~[581,582] ([582,583] ([588,589] name[589,594] ||[595,597] name[598,603] )[603,604] &&[605,607] comment[608,624|610,624|608,610]// ([629,630] name[630,635] ||[636,638] name[639,644] )[644,645] ||[646,648] comment[649,665|651,665|649,651]// name[670,675] comment[676,692|678,692|676,678]// )[693,694] ;[694,695] void[697,701] ([701,702] ([707,708] name[708,713] ||[714,716] name[717,722] )[722,723] &&[724,726] comment[727,736|729,736|727,729]// ([741,742] name[742,747] ||[748,750] name[751,756] )[756,757] ||[758,760] comment[761,770|763,770|761,763]// name[775,780] comment[781,790|783,790|781,783]// )[791,792] ;[792,793] void[795,799] ([799,800] ([805,806] name[806,807] ||[808,810] name[811,812] )[812,813] &&[814,816] ([817,818] comment[819,828|821,828|819,821]// name[833,834] ||[835,837] name[838,839] )[839,840] comment[841,857|843,857|841,843]// )[858,859] ;[859,860] !/~[862,863] ([863,864] name[869,870] &&[871,873] ([874,875] comment[876,891|878,891|876,878]// name[896,897] ||[898,900] name[901,902] )[902,903] comment[904,917|906,917|904,906]// )[918,919] ;[919,920] end=921
```

## parses: tree

```
Program[0,921] sourceType="module"
  body[0]: ExpressionStatement[0,66]
    expression: UnaryExpression[0,66] prefix operator="!"
      argument: LogicalExpression[7,40] operator="||"
        left: LogicalExpression[7,24] operator="||"
          left: Identifier[7,8] name="x"
          right: Identifier[23,24] name="y"
        right: Identifier[39,40] name="z"
  body[1]: ExpressionStatement[68,130]
    expression: UnaryExpression[68,129] prefix operator="!"
      argument: LogicalExpression[75,120] operator="||"
        left: LogicalExpression[75,100] operator="||"
          left: Identifier[75,80] name="cond1"
          right: Identifier[95,100] name="cond2"
        right: Identifier[115,120] name="cond3"
  body[2]: ExpressionStatement[132,190]
    expression: UnaryExpression[132,189] prefix operator="!"
      argument: LogicalExpression[139,176] operator="||"
        left: LogicalExpression[139,158] operator="&&"
          left: Identifier[139,140] name="a"
          right: Identifier[157,158] name="b"
        right: Identifier[175,176] name="c"
  body[3]: ExpressionStatement[192,233]
    expression: UnaryExpression[192,232] prefix operator="!"
      argument: LogicalExpression[199,223] operator="||"
        left: Identifier[199,200] name="x"
        right: LogicalExpression[216,222] operator="&&"
          left: Identifier[216,217] name="y"
          right: Identifier[221,222] name="z"
  body[4]: ExpressionStatement[235,329]
    expression: UnaryExpression[235,328] prefix operator="!"
      argument: LogicalExpression[242,307] operator="||"
        left: LogicalExpression[242,278] operator="||"
          left: Identifier[242,243] name="a"
          right: LogicalExpression[271,277] operator="||"
            left: Identifier[271,272] name="b"
            right: Identifier[276,277] name="c"
        right: Identifier[306,307] name="d"
  body[5]: ExpressionStatement[331,410]
    expression: UnaryExpression[331,409] prefix operator="void"
      argument: LogicalExpression[341,397] operator="||"
        left: LogicalExpression[341,360] operator="&&"
          left: Identifier[341,342] name="p"
          right: Identifier[359,360] name="q"
        right: LogicalExpression[378,397] operator="&&"
          left: Identifier[378,379] name="r"
          right: Identifier[396,397] name="s"
  body[6]: ExpressionStatement[412,497]
    expression: UnaryExpression[412,496] prefix operator="void"
      argument: LogicalExpression[422,487] operator="||"
        left: LogicalExpression[422,467] operator="||"
          left: Identifier[422,427] name="cond1"
          right: LogicalExpression[442,467] operator="&&"
            left: Identifier[442,447] name="cond2"
            right: Identifier[462,467] name="cond3"
        right: Identifier[482,487] name="cond4"
  body[7]: ExpressionStatement[499,579]
    expression: UnaryExpression[499,578] prefix operator="!"
      argument: LogicalExpression[506,561] operator="||"
        left: LogicalExpression[507,521] operator="&&"
          left: Identifier[507,512] name="cond1"
          right: Identifier[516,521] name="cond2"
        right: LogicalExpression[546,560] operator="||"
          left: Identifier[546,551] name="cond3"
          right: Identifier[555,560] name="cond4"
  body[8]: ExpressionStatement[581,695]
    expression: UnaryExpression[581,694] prefix operator="!"
      argument: LogicalExpression[588,675] operator="||"
        left: LogicalExpression[588,645] operator="&&"
          left: LogicalExpression[589,603] operator="||"
            left: Identifier[589,594] name="cond1"
            right: Identifier[598,603] name="cond2"
          right: LogicalExpression[630,644] operator="||"
            left: Identifier[630,635] name="cond3"
            right: Identifier[639,644] name="cond4"
        right: Identifier[670,675] name="cond5"
  body[9]: ExpressionStatement[697,793]
    expression: UnaryExpression[697,792] prefix operator="void"
      argument: LogicalExpression[707,780] operator="||"
        left: LogicalExpression[707,757] operator="&&"
          left: LogicalExpression[708,722] operator="||"
            left: Identifier[708,713] name="condA"
            right: Identifier[717,722] name="condB"
          right: LogicalExpression[742,756] operator="||"
            left: Identifier[742,747] name="condC"
            right: Identifier[751,756] name="condD"
        right: Identifier[775,780] name="condE"
  body[10]: ExpressionStatement[795,860]
    expression: UnaryExpression[795,859] prefix operator="void"
      argument: LogicalExpression[805,840] operator="&&"
        left: LogicalExpression[806,812] operator="||"
          left: Identifier[806,807] name="x"
          right: Identifier[811,812] name="y"
        right: LogicalExpression[833,839] operator="||"
          left: Identifier[833,834] name="z"
          right: Identifier[838,839] name="w"
  body[11]: ExpressionStatement[862,920]
    expression: UnaryExpression[862,919] prefix operator="!"
      argument: LogicalExpression[869,903] operator="&&"
        left: Identifier[869,870] name="a"
        right: LogicalExpression[896,902] operator="||"
          left: Identifier[896,897] name="b"
          right: Identifier[901,902] name="c"
```

## prints {"mode":"beautify"}: code

```
!(x || y || z);

!(cond1 || cond2 || cond3);

!(a && b || c);

!(x || y && z);

!(a || (b || c) || d);

void (p && q || r && s);

void (cond1 || cond2 && cond3 || cond4);

!(cond1 && cond2 || (cond3 || cond4));

!((cond1 || cond2) && (cond3 || cond4) || cond5);

void ((condA || condB) && (condC || condD) || condE);

void ((x || y) && (z || w));

!(a && (b || c));
```

## prints {"mode":"minify"}: code

```
!(x||y||z);!(cond1||cond2||cond3);!(a&&b||c);!(x||y&&z);!(a||(b||c)||d);void(p&&q||r&&s);void(cond1||cond2&&cond3||cond4);!(cond1&&cond2||(cond3||cond4));!((cond1||cond2)&&(cond3||cond4)||cond5);void((condA||condB)&&(condC||condD)||condE);void((x||y)&&(z||w));!(a&&(b||c));
```

## prints {"mode":"copy"}: code

```
!(
    x || // foo
    y || // bar
    z /*
    * comment
    */
)

!(
    cond1 || // foo
    cond2 || // bar
    cond3 // baz
);

!(
    a && // alpha
    b || // bravo
    c // charlie
);

!(
    x || // foo
    (y && z) // bar
);

!(
    a || // first condition
    (b || c) // second condition
    || d // third condition
);

void(
    p && // first
    q || // second
    r && // third
    s // fourth
);

void(
    cond1 || // foo
    cond2 && // bar
    cond3 || // baz
    cond4 // qux
);

!(
    (cond1 && cond2) || // multi-cond1
    (cond3 || cond4) // multi-cond2
);

!(
    (cond1 || cond2) && // complex-cond1
    (cond3 || cond4) || // complex-cond2
    cond5 // complex-cond3
);

void(
    (condA || condB) && // test A
    (condC || condD) || // test B
    condE // test C
);

void(
    (x || y) && ( // nested
    z || w) // comment for w
);

!(
    a && ( // begin nested
    b || c) // end nested
);

```

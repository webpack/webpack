## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[15,19] num[20,21] :[21,22] name[27,32] ([32,33] string[34,37|35,36]="3" )[38,39] ;[39,40] break[45,50] ;[50,51] case[54,58] num[59,60] :[60,61] name[66,71] ([71,72] string[73,76|74,75]="4" )[77,78] ;[78,79] break[84,89] ;[89,90] case[93,97] num[98,99] :[99,100] name[105,110] ([110,111] string[112,115|113,114]="5" )[116,117] ;[117,118] break[123,128] ;[128,129] default[132,139] :[139,140] name[145,150] ([150,151] string[152,161|153,160]="default" )[162,163] ;[163,164] }[165,166] switch[168,174] ([175,176] name[176,252] )[252,253] {[254,255] case[258,262] num[263,264] :[264,265] name[270,275] ([275,276] string[277,280|278,279]="3" )[281,282] ;[282,283] break[288,293] ;[293,294] default[297,304] :[304,305] name[310,315] ([315,316] string[317,326|318,325]="default" )[327,328] ;[328,329] }[330,331] switch[333,339] ([340,341] name[341,417] </>/<=/>=[418,419] name[420,496] )[496,497] {[498,499] case[502,506] num[507,508] :[508,509] name[514,519] ([519,520] string[521,524|522,523]="3" )[525,526] ;[526,527] break[532,537] ;[537,538] default[541,548] :[548,549] name[554,559] ([559,560] string[561,570|562,569]="default" )[571,572] ;[572,573] }[574,575] switch[577,583] ([584,585] name[585,620] &&[621,623] name[624,666] )[666,667] {[668,669] }[670,671] switch[673,679] ([680,681] name[681,716] &&[717,719] name[720,755] )[755,756] {[757,758] }[759,760] end=761
```

## parses: tree

```
Program[0,761] sourceType="module"
  body[0]: SwitchStatement[0,166]
    discriminant: Identifier[8,9] name="a"
    cases[0]: SwitchCase[15,51]
      test: Literal[20,21] value=3 raw="3"
      consequent[0]: ExpressionStatement[27,40]
        expression: CallExpression[27,39]
          callee: Identifier[27,32] name="alert"
          arguments: Literal[34,37] value="3" raw="'3'"
      consequent[1]: BreakStatement[45,51]
    cases[1]: SwitchCase[54,90]
      test: Literal[59,60] value=4 raw="4"
      consequent[0]: ExpressionStatement[66,79]
        expression: CallExpression[66,78]
          callee: Identifier[66,71] name="alert"
          arguments: Literal[73,76] value="4" raw="'4'"
      consequent[1]: BreakStatement[84,90]
    cases[2]: SwitchCase[93,129]
      test: Literal[98,99] value=5 raw="5"
      consequent[0]: ExpressionStatement[105,118]
        expression: CallExpression[105,117]
          callee: Identifier[105,110] name="alert"
          arguments: Literal[112,115] value="5" raw="'5'"
      consequent[1]: BreakStatement[123,129]
    cases[3]: SwitchCase[132,164]
      consequent: ExpressionStatement[145,164]
        expression: CallExpression[145,163]
          callee: Identifier[145,150] name="alert"
          arguments: Literal[152,161] value="default" raw="'default'"
  body[1]: SwitchStatement[168,331]
    discriminant: Identifier[176,252] name="veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong"
    cases[0]: SwitchCase[258,294]
      test: Literal[263,264] value=3 raw="3"
      consequent[0]: ExpressionStatement[270,283]
        expression: CallExpression[270,282]
          callee: Identifier[270,275] name="alert"
          arguments: Literal[277,280] value="3" raw="'3'"
      consequent[1]: BreakStatement[288,294]
    cases[1]: SwitchCase[297,329]
      consequent: ExpressionStatement[310,329]
        expression: CallExpression[310,328]
          callee: Identifier[310,315] name="alert"
          arguments: Literal[317,326] value="default" raw="'default'"
  body[2]: SwitchStatement[333,575]
    discriminant: BinaryExpression[341,496] operator=">"
      left: Identifier[341,417] name="veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong"
      right: Identifier[420,496] name="veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong"
    cases[0]: SwitchCase[502,538]
      test: Literal[507,508] value=3 raw="3"
      consequent[0]: ExpressionStatement[514,527]
        expression: CallExpression[514,526]
          callee: Identifier[514,519] name="alert"
          arguments: Literal[521,524] value="3" raw="'3'"
      consequent[1]: BreakStatement[532,538]
    cases[1]: SwitchCase[541,573]
      consequent: ExpressionStatement[554,573]
        expression: CallExpression[554,572]
          callee: Identifier[554,559] name="alert"
          arguments: Literal[561,570] value="default" raw="'default'"
  body[3]: SwitchStatement[577,671]
    discriminant: LogicalExpression[585,666] operator="&&"
      left: Identifier[585,620] name="$veryLongAndVeryVerboseVariableName"
      right: Identifier[624,666] name="$anotherVeryLongAndVeryVerboseVariableName"
  body[4]: SwitchStatement[673,760]
    discriminant: LogicalExpression[681,755] operator="&&"
      left: Identifier[681,716] name="$longButSlightlyShorterVariableName"
      right: Identifier[720,755] name="$anotherSlightlyShorterVariableName"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 3:
    alert("3");
    break;
  case 4:
    alert("4");
    break;
  case 5:
    alert("5");
    break;
  default:
    alert("default");
}

switch (
  veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong
) {
  case 3:
    alert("3");
    break;
  default:
    alert("default");
}

switch (
  veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong >
    veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong
) {
  case 3:
    alert("3");
    break;
  default:
    alert("default");
}

switch (
  $veryLongAndVeryVerboseVariableName &&
    $anotherVeryLongAndVeryVerboseVariableName
) {}

switch (
  $longButSlightlyShorterVariableName && $anotherSlightlyShorterVariableName
) {}
```

## prints {"mode":"minify"}: code

```
switch(a){case 3:alert("3");break;case 4:alert("4");break;case 5:alert("5");break;default:alert("default")}switch(veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong){case 3:alert("3");break;default:alert("default")}switch(veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong>veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong){case 3:alert("3");break;default:alert("default")}switch($veryLongAndVeryVerboseVariableName&&$anotherVeryLongAndVeryVerboseVariableName){}switch($longButSlightlyShorterVariableName&&$anotherSlightlyShorterVariableName){}
```

## prints {"mode":"copy"}: code

```
switch (a) {
  case 3:
    alert( '3' );
    break;
  case 4:
    alert( '4' );
    break;
  case 5:
    alert( '5' );
    break;
  default:
    alert( 'default' );
}

switch (veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong) {
  case 3:
    alert( '3' );
    break;
  default:
    alert( 'default' );
}

switch (veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong > veryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryLong) {
  case 3:
    alert( '3' );
    break;
  default:
    alert( 'default' );
}

switch ($veryLongAndVeryVerboseVariableName && $anotherVeryLongAndVeryVerboseVariableName) {
}

switch ($longButSlightlyShorterVariableName && $anotherSlightlyShorterVariableName) {
}

```

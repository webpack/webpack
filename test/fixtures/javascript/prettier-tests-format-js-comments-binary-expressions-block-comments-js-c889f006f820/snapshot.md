## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ||[6,8] comment[9,23|11,21|9,11]/* name[24,25] ;[25,26] name[28,29] =[30,31] name[32,33] comment[34,48|36,46|34,36]/* ||[49,51] name[52,53] ;[53,54] name[56,57] =[58,59] name[60,61] ||[62,64] comment[65,149|67,147|65,67]/* name[150,151] ;[151,152] name[154,155] =[156,157] name[158,159] comment[160,244|162,242|160,162]/* ||[245,247] name[248,249] ;[249,250] name[252,253] =[254,255] name[256,257] ||[258,260] comment[261,345|263,343|261,263]/* name[346,347] ;[347,348] name[350,351] =[352,353] name[354,355] &&[356,358] comment[359,373|361,371|359,361]/* name[374,375] ;[375,376] name[378,379] =[380,381] name[382,383] comment[384,398|386,396|384,386]/* &&[399,401] name[402,403] ;[403,404] name[406,407] =[408,409] name[410,411] &&[412,414] comment[415,499|417,497|415,417]/* name[500,501] ;[501,502] name[504,505] =[506,507] name[508,509] comment[510,594|512,592|510,512]/* &&[595,597] name[598,599] ;[599,600] name[602,603] =[604,605] name[606,607] &&[608,610] comment[611,695|613,693|611,613]/* name[696,697] ;[697,698] name[700,701] =[702,703] name[704,705] +/-[706,707] comment[708,722|710,720|708,710]/* name[723,724] ;[724,725] name[727,728] =[729,730] name[731,732] comment[733,747|735,745|733,735]/* +/-[748,749] name[750,751] ;[751,752] name[754,755] =[756,757] name[758,759] +/-[760,761] comment[762,846|764,844|762,764]/* name[847,848] ;[848,849] name[851,852] =[853,854] name[855,856] comment[857,941|859,939|857,859]/* +/-[942,943] name[944,945] ;[945,946] name[948,949] =[950,951] name[952,953] +/-[954,955] comment[956,1040|958,1038|956,958]/* name[1041,1042] ;[1042,1043] end=1043
```

## parses: tree

```
Program[0,1043] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="a"
      right: LogicalExpression[4,25] operator="||"
        left: Identifier[4,5] name="b"
        right: Identifier[24,25] name="c"
  body[1]: ExpressionStatement[28,54]
    expression: AssignmentExpression[28,53] operator="="
      left: Identifier[28,29] name="a"
      right: LogicalExpression[32,53] operator="||"
        left: Identifier[32,33] name="b"
        right: Identifier[52,53] name="c"
  body[2]: ExpressionStatement[56,152]
    expression: AssignmentExpression[56,151] operator="="
      left: Identifier[56,57] name="a"
      right: LogicalExpression[60,151] operator="||"
        left: Identifier[60,61] name="b"
        right: Identifier[150,151] name="c"
  body[3]: ExpressionStatement[154,250]
    expression: AssignmentExpression[154,249] operator="="
      left: Identifier[154,155] name="a"
      right: LogicalExpression[158,249] operator="||"
        left: Identifier[158,159] name="b"
        right: Identifier[248,249] name="c"
  body[4]: ExpressionStatement[252,348]
    expression: AssignmentExpression[252,347] operator="="
      left: Identifier[252,253] name="a"
      right: LogicalExpression[256,347] operator="||"
        left: Identifier[256,257] name="b"
        right: Identifier[346,347] name="c"
  body[5]: ExpressionStatement[350,376]
    expression: AssignmentExpression[350,375] operator="="
      left: Identifier[350,351] name="a"
      right: LogicalExpression[354,375] operator="&&"
        left: Identifier[354,355] name="b"
        right: Identifier[374,375] name="c"
  body[6]: ExpressionStatement[378,404]
    expression: AssignmentExpression[378,403] operator="="
      left: Identifier[378,379] name="a"
      right: LogicalExpression[382,403] operator="&&"
        left: Identifier[382,383] name="b"
        right: Identifier[402,403] name="c"
  body[7]: ExpressionStatement[406,502]
    expression: AssignmentExpression[406,501] operator="="
      left: Identifier[406,407] name="a"
      right: LogicalExpression[410,501] operator="&&"
        left: Identifier[410,411] name="b"
        right: Identifier[500,501] name="c"
  body[8]: ExpressionStatement[504,600]
    expression: AssignmentExpression[504,599] operator="="
      left: Identifier[504,505] name="a"
      right: LogicalExpression[508,599] operator="&&"
        left: Identifier[508,509] name="b"
        right: Identifier[598,599] name="c"
  body[9]: ExpressionStatement[602,698]
    expression: AssignmentExpression[602,697] operator="="
      left: Identifier[602,603] name="a"
      right: LogicalExpression[606,697] operator="&&"
        left: Identifier[606,607] name="b"
        right: Identifier[696,697] name="c"
  body[10]: ExpressionStatement[700,725]
    expression: AssignmentExpression[700,724] operator="="
      left: Identifier[700,701] name="a"
      right: BinaryExpression[704,724] operator="+"
        left: Identifier[704,705] name="b"
        right: Identifier[723,724] name="c"
  body[11]: ExpressionStatement[727,752]
    expression: AssignmentExpression[727,751] operator="="
      left: Identifier[727,728] name="a"
      right: BinaryExpression[731,751] operator="+"
        left: Identifier[731,732] name="b"
        right: Identifier[750,751] name="c"
  body[12]: ExpressionStatement[754,849]
    expression: AssignmentExpression[754,848] operator="="
      left: Identifier[754,755] name="a"
      right: BinaryExpression[758,848] operator="+"
        left: Identifier[758,759] name="b"
        right: Identifier[847,848] name="c"
  body[13]: ExpressionStatement[851,946]
    expression: AssignmentExpression[851,945] operator="="
      left: Identifier[851,852] name="a"
      right: BinaryExpression[855,945] operator="+"
        left: Identifier[855,856] name="b"
        right: Identifier[944,945] name="c"
  body[14]: ExpressionStatement[948,1043]
    expression: AssignmentExpression[948,1042] operator="="
      left: Identifier[948,949] name="a"
      right: BinaryExpression[952,1042] operator="+"
        left: Identifier[952,953] name="b"
        right: Identifier[1041,1042] name="c"
```

## prints {"mode":"beautify"}: code

```
a = b || c;

a = b || c;

a = b || c;

a = b || c;

a = b || c;

a = b && c;

a = b && c;

a = b && c;

a = b && c;

a = b && c;

a = b + c;

a = b + c;

a = b + c;

a = b + c;

a = b + c;
```

## prints {"mode":"minify"}: code

```
a=b||c;a=b||c;a=b||c;a=b||c;a=b||c;a=b&&c;a=b&&c;a=b&&c;a=b&&c;a=b&&c;a=b+c;a=b+c;a=b+c;a=b+c;a=b+c;
```

## prints {"mode":"copy"}: code

```
a = b || /** Comment */
c;

a = b /** Comment */ ||
c;

a = b || /** TODO this is a very very very very long comment that makes it go > 80 columns */
c;

a = b /** TODO this is a very very very very long comment that makes it go > 80 columns */ ||
c;

a = b || /** TODO this is a very very very very long comment that makes it go > 80 columns */ c;

a = b && /** Comment */
c;

a = b /** Comment */ &&
c;

a = b && /** TODO this is a very very very very long comment that makes it go > 80 columns */
c;

a = b /** TODO this is a very very very very long comment that makes it go > 80 columns */ &&
c;

a = b && /** TODO this is a very very very very long comment that makes it go > 80 columns */ c;

a = b + /** Comment */
c;

a = b /** Comment */ +
c;

a = b + /** TODO this is a very very very very long comment that makes it go > 80 columns */
c;

a = b /** TODO this is a very very very very long comment that makes it go > 80 columns */ +
c;

a = b + /** TODO this is a very very very very long comment that makes it go > 80 columns */ c;
```

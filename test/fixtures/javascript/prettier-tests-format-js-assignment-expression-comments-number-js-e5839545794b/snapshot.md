## tokenizes: tokens

```
name[0,8] =[9,10] comment[13,23|15,23|13,15]// num[26,27] ;[27,28] name[30,38] =[39,40] comment[44,54|46,54|44,46]// num[58,59] ;[59,60] name[62,70] =[71,72] comment[75,86|77,86|75,77]// comment[89,100|91,100|89,91]// num[103,104] ;[104,105] name[107,115] =[116,117] comment[118,131|120,129|118,120]/* num[134,135] ;[135,136] name[138,146] =[147,148] comment[149,164|151,162|149,151]/* comment[167,182|169,180|167,169]/* num[185,186] ;[186,187] name[189,197] =[198,199] comment[202,212|204,212|202,204]// num[215,216] ;[216,217] var[219,222] name[223,231] =[232,233] comment[237,247|239,247|237,239]// num[251,252] ;[252,253] var[255,258] name[259,267] =[268,269] comment[272,283|274,283|272,274]// comment[286,297|288,297|286,288]// num[300,301] ;[301,302] var[304,307] name[308,316] =[317,318] comment[319,332|321,330|319,321]/* num[335,336] ;[336,337] var[339,342] name[343,351] =[352,353] comment[354,369|356,367|354,356]/* comment[372,387|374,385|372,374]/* num[390,391] ;[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: AssignmentExpression[0,27] operator="="
      left: Identifier[0,8] name="fnNumber"
      right: Literal[26,27] value=3 raw="3"
  body[1]: ExpressionStatement[30,60]
    expression: AssignmentExpression[30,59] operator="="
      left: Identifier[30,38] name="fnNumber"
      right: Literal[58,59] value=3 raw="3"
  body[2]: ExpressionStatement[62,105]
    expression: AssignmentExpression[62,104] operator="="
      left: Identifier[62,70] name="fnNumber"
      right: Literal[103,104] value=3 raw="3"
  body[3]: ExpressionStatement[107,136]
    expression: AssignmentExpression[107,135] operator="="
      left: Identifier[107,115] name="fnNumber"
      right: Literal[134,135] value=3 raw="3"
  body[4]: ExpressionStatement[138,187]
    expression: AssignmentExpression[138,186] operator="="
      left: Identifier[138,146] name="fnNumber"
      right: Literal[185,186] value=3 raw="3"
  body[5]: ExpressionStatement[189,217]
    expression: AssignmentExpression[189,216] operator="="
      left: Identifier[189,197] name="fnNumber"
      right: Literal[215,216] value=3 raw="3"
  body[6]: VariableDeclaration[219,253] kind="var"
    declarations: VariableDeclarator[223,252]
      id: Identifier[223,231] name="fnNumber"
      init: Literal[251,252] value=3 raw="3"
  body[7]: VariableDeclaration[255,302] kind="var"
    declarations: VariableDeclarator[259,301]
      id: Identifier[259,267] name="fnNumber"
      init: Literal[300,301] value=3 raw="3"
  body[8]: VariableDeclaration[304,337] kind="var"
    declarations: VariableDeclarator[308,336]
      id: Identifier[308,316] name="fnNumber"
      init: Literal[335,336] value=3 raw="3"
  body[9]: VariableDeclaration[339,392] kind="var"
    declarations: VariableDeclarator[343,391]
      id: Identifier[343,351] name="fnNumber"
      init: Literal[390,391] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
fnNumber = 3;

fnNumber = 3;

fnNumber = 3;

fnNumber = 3;

fnNumber = 3;

fnNumber = 3;

var fnNumber = 3;

var fnNumber = 3;

var fnNumber = 3;

var fnNumber = 3;
```

## prints {"mode":"minify"}: code

```
fnNumber=3;fnNumber=3;fnNumber=3;fnNumber=3;fnNumber=3;fnNumber=3;var fnNumber=3;var fnNumber=3;var fnNumber=3;var fnNumber=3;
```

## prints {"mode":"copy"}: code

```
fnNumber =
  // Comment
  3;

fnNumber =

  // Comment

  3;

fnNumber =
  // Comment0
  // Comment1
  3;

fnNumber = /* comment */
  3;

fnNumber = /* comments0 */
  /* comments1 */
  3;

fnNumber =
  // Comment
  3;

var fnNumber =

  // Comment

  3;

var fnNumber =
  // Comment0
  // Comment1
  3;

var fnNumber = /* comment */
  3;

var fnNumber = /* comments0 */
  /* comments1 */
  3;

```

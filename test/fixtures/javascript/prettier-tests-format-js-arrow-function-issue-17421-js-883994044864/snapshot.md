## tokenizes: tokens

```
name[0,1] =[2,3] ([6,7] name[7,9] )[9,10] =>[11,13] comment[14,19|16,19|14,16]// ([21,22] name[22,24] )[24,25] =>[26,28] name[29,31] name[32,33] =[34,35] ([38,39] name[39,41] )[41,42] =>[43,45] comment[48,53|50,53|48,50]// ([55,56] name[56,58] )[58,59] =>[60,62] name[63,65] name[67,68] =[69,70] ([73,74] name[74,76] )[76,77] =>[78,80] comment[81,86|83,86|81,83]// {[88,89] }[89,90] name[91,92] =[93,94] ([97,98] name[98,100] )[100,101] =>[102,104] comment[107,112|109,112|107,109]// {[114,115] }[115,116] name[118,119] =[120,121] ([124,125] name[125,127] )[127,128] =>[129,131] comment[132,137|134,137|132,134]// {[139,140] name[140,144] ([144,145] )[145,146] }[146,147] name[148,149] =[150,151] ([154,155] name[155,157] )[157,158] =>[159,161] comment[164,169|166,169|164,166]// {[171,172] name[172,176] ([176,177] )[177,178] }[178,179] name[181,182] =[183,184] ([187,188] )[188,189] =>[190,192] comment[193,198|195,198|193,195]// ([200,201] name[201,203] )[203,204] =>[205,207] name[208,210] name[211,212] =[213,214] ([217,218] )[218,219] =>[220,222] comment[225,230|227,230|225,227]// ([232,233] name[233,235] )[235,236] =>[237,239] name[240,242] name[244,245] =[246,247] ([250,251] name[251,253] )[253,254] =>[255,257] comment[258,283|260,281|258,260]/* ([285,286] name[286,288] )[288,289] =>[290,292] name[293,295] name[297,298] =[299,300] ([303,304] name[304,306] )[306,307] =>[308,310] comment[313,338|315,336|313,315]/* ([340,341] name[341,343] )[343,344] =>[345,347] name[348,350] name[352,353] =[354,355] ([358,359] name[359,361] )[361,362] =>[363,365] comment[368,393|370,391|368,370]/* ([394,395] name[395,397] )[397,398] =>[399,401] name[402,404] name[406,407] =[408,409] ([412,413] )[413,414] =>[415,417] comment[418,443|420,441|418,420]/* ([445,446] name[446,448] )[448,449] =>[450,452] name[453,455] name[457,458] =[459,460] ([463,464] )[464,465] =>[466,468] comment[471,496|473,494|471,473]/* ([498,499] name[499,501] )[501,502] =>[503,505] name[506,508] name[510,511] =[512,513] ([516,517] )[517,518] =>[519,521] comment[524,549|526,547|524,526]/* ([550,551] name[551,553] )[553,554] =>[555,557] name[558,560] end=561
```

## parses: tree

```
Program[0,561] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="a"
      right: ArrowFunctionExpression[6,31] expression
        params: Identifier[7,9] name="id"
        body: ArrowFunctionExpression[21,31] expression
          params: Identifier[22,24] name="id"
          body: Identifier[29,31] name="id"
  body[1]: ExpressionStatement[32,65]
    expression: AssignmentExpression[32,65] operator="="
      left: Identifier[32,33] name="a"
      right: ArrowFunctionExpression[38,65] expression
        params: Identifier[39,41] name="id"
        body: ArrowFunctionExpression[55,65] expression
          params: Identifier[56,58] name="id"
          body: Identifier[63,65] name="id"
  body[2]: ExpressionStatement[67,90]
    expression: AssignmentExpression[67,90] operator="="
      left: Identifier[67,68] name="a"
      right: ArrowFunctionExpression[73,90]
        params: Identifier[74,76] name="id"
        body: BlockStatement[88,90]
  body[3]: ExpressionStatement[91,116]
    expression: AssignmentExpression[91,116] operator="="
      left: Identifier[91,92] name="a"
      right: ArrowFunctionExpression[97,116]
        params: Identifier[98,100] name="id"
        body: BlockStatement[114,116]
  body[4]: ExpressionStatement[118,147]
    expression: AssignmentExpression[118,147] operator="="
      left: Identifier[118,119] name="a"
      right: ArrowFunctionExpression[124,147]
        params: Identifier[125,127] name="id"
        body: BlockStatement[139,147]
          body: ExpressionStatement[140,146]
            expression: CallExpression[140,146]
              callee: Identifier[140,144] name="call"
  body[5]: ExpressionStatement[148,179]
    expression: AssignmentExpression[148,179] operator="="
      left: Identifier[148,149] name="a"
      right: ArrowFunctionExpression[154,179]
        params: Identifier[155,157] name="id"
        body: BlockStatement[171,179]
          body: ExpressionStatement[172,178]
            expression: CallExpression[172,178]
              callee: Identifier[172,176] name="call"
  body[6]: ExpressionStatement[181,210]
    expression: AssignmentExpression[181,210] operator="="
      left: Identifier[181,182] name="a"
      right: ArrowFunctionExpression[187,210] expression
        body: ArrowFunctionExpression[200,210] expression
          params: Identifier[201,203] name="id"
          body: Identifier[208,210] name="id"
  body[7]: ExpressionStatement[211,242]
    expression: AssignmentExpression[211,242] operator="="
      left: Identifier[211,212] name="a"
      right: ArrowFunctionExpression[217,242] expression
        body: ArrowFunctionExpression[232,242] expression
          params: Identifier[233,235] name="id"
          body: Identifier[240,242] name="id"
  body[8]: ExpressionStatement[244,295]
    expression: AssignmentExpression[244,295] operator="="
      left: Identifier[244,245] name="a"
      right: ArrowFunctionExpression[250,295] expression
        params: Identifier[251,253] name="id"
        body: ArrowFunctionExpression[285,295] expression
          params: Identifier[286,288] name="id"
          body: Identifier[293,295] name="id"
  body[9]: ExpressionStatement[297,350]
    expression: AssignmentExpression[297,350] operator="="
      left: Identifier[297,298] name="a"
      right: ArrowFunctionExpression[303,350] expression
        params: Identifier[304,306] name="id"
        body: ArrowFunctionExpression[340,350] expression
          params: Identifier[341,343] name="id"
          body: Identifier[348,350] name="id"
  body[10]: ExpressionStatement[352,404]
    expression: AssignmentExpression[352,404] operator="="
      left: Identifier[352,353] name="a"
      right: ArrowFunctionExpression[358,404] expression
        params: Identifier[359,361] name="id"
        body: ArrowFunctionExpression[394,404] expression
          params: Identifier[395,397] name="id"
          body: Identifier[402,404] name="id"
  body[11]: ExpressionStatement[406,455]
    expression: AssignmentExpression[406,455] operator="="
      left: Identifier[406,407] name="a"
      right: ArrowFunctionExpression[412,455] expression
        body: ArrowFunctionExpression[445,455] expression
          params: Identifier[446,448] name="id"
          body: Identifier[453,455] name="id"
  body[12]: ExpressionStatement[457,508]
    expression: AssignmentExpression[457,508] operator="="
      left: Identifier[457,458] name="a"
      right: ArrowFunctionExpression[463,508] expression
        body: ArrowFunctionExpression[498,508] expression
          params: Identifier[499,501] name="id"
          body: Identifier[506,508] name="id"
  body[13]: ExpressionStatement[510,560]
    expression: AssignmentExpression[510,560] operator="="
      left: Identifier[510,511] name="a"
      right: ArrowFunctionExpression[516,560] expression
        body: ArrowFunctionExpression[550,560] expression
          params: Identifier[551,553] name="id"
          body: Identifier[558,560] name="id"
```

## prints {"mode":"beautify"}: code

```
a = (id) => (id) => id;
a = (id) => (id) => id;

a = (id) => {};
a = (id) => {};

a = (id) => {
  call();
};
a = (id) => {
  call();
};

a = () => (id) => id;
a = () => (id) => id;

a = (id) => (id) => id;

a = (id) => (id) => id;

a = (id) => (id) => id;

a = () => (id) => id;

a = () => (id) => id;

a = () => (id) => id;
```

## prints {"mode":"minify"}: code

```
a=id=>id=>id;a=id=>id=>id;a=id=>{};a=id=>{};a=id=>{call()};a=id=>{call()};a=()=>id=>id;a=()=>id=>id;a=id=>id=>id;a=id=>id=>id;a=id=>id=>id;a=()=>id=>id;a=()=>id=>id;a=()=>id=>id;
```

## prints {"mode":"copy"}: code

```
a =
  (id) => // 11
	(id) => id
a =
  (id) =>
  // 12
	(id) => id

a =
  (id) => // 21
	{}
a =
  (id) =>
  // 22
	{}

a =
  (id) => // 21
	{call()}
a =
  (id) =>
  // 22
	{call()}

a =
  () => // 31
	(id) => id
a =
  () =>
  // 32
	(id) => id

a =
  (id) => /** @param {string} id */
	(id) => id

a =
  (id) =>
  /** @param {string} id */
	(id) => id

a =
  (id) =>
  /** @param {string} id */ (id) => id

a =
  () => /** @param {string} id */
	(id) => id

a =
  () =>
  /** @param {string} id */
	(id) => id

a =
  () =>
  /** @param {string} id */ (id) => id

```

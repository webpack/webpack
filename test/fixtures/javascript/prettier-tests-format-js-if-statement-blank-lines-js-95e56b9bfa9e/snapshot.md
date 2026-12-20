## tokenizes: tokens

```
comment[0,5|2,5|0,2]// if[6,8] ([9,10] num[10,11] )[11,12] {[13,14] name[17,18] ([18,19] )[19,20] ;[20,21] }[22,23] comment[25,30|27,30|25,27]// else[31,35] if[36,38] ([39,40] num[40,41] )[41,42] {[43,44] name[47,48] ([48,49] )[49,50] ;[50,51] }[52,53] comment[55,60|57,60|55,57]// else[61,65] {[66,67] name[70,71] ([71,72] )[72,73] ;[73,74] }[75,76] comment[78,86|80,84|78,80]/* if[87,89] ([90,91] num[91,92] )[92,93] {[94,95] name[98,99] ([99,100] )[100,101] ;[101,102] }[103,104] comment[106,114|108,112|106,108]/* else[115,119] if[120,122] ([123,124] num[124,125] )[125,126] {[127,128] name[131,132] ([132,133] )[133,134] ;[134,135] }[136,137] comment[139,147|141,145|139,141]/* else[148,152] {[153,154] name[157,158] ([158,159] )[159,160] ;[160,161] }[162,163] comment[165,170|167,170|165,167]// if[171,173] ([174,175] num[175,176] )[176,177] name[180,181] ([181,182] )[182,183] ;[183,184] comment[186,191|188,191|186,188]// else[192,196] if[197,199] ([200,201] num[201,202] )[202,203] name[206,207] ([207,208] )[208,209] ;[209,210] comment[212,217|214,217|212,214]// else[218,222] name[225,226] ([226,227] )[227,228] ;[228,229] comment[231,236|233,236|231,233]// if[237,239] ([240,241] num[241,242] )[242,243] name[246,247] ([247,248] )[248,249] ;[249,250] comment[252,257|254,257|252,254]// else[258,262] if[263,265] ([266,267] num[267,268] )[268,269] name[272,273] ([273,274] )[274,275] ;[275,276] comment[278,283|280,283|278,280]// else[284,288] name[291,292] ([292,293] )[293,294] ;[294,295] comment[297,305|299,303|297,299]/* if[306,308] ([309,310] num[310,311] )[311,312] {[313,314] name[317,318] ([318,319] )[319,320] ;[320,321] }[322,323] comment[325,333|327,331|325,327]/* else[334,338] if[339,341] ([342,343] num[343,344] )[344,345] {[346,347] name[350,351] ([351,352] )[352,353] ;[353,354] }[355,356] comment[358,366|360,364|358,360]/* else[367,371] {[372,373] name[376,377] ([377,378] )[378,379] ;[379,380] }[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: IfStatement[6,76]
    test: Literal[10,11] value=1 raw="1"
    consequent: BlockStatement[13,23]
      body: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="a"
    alternate: IfStatement[36,76]
      test: Literal[40,41] value=2 raw="2"
      consequent: BlockStatement[43,53]
        body: ExpressionStatement[47,51]
          expression: CallExpression[47,50]
            callee: Identifier[47,48] name="a"
      alternate: BlockStatement[66,76]
        body: ExpressionStatement[70,74]
          expression: CallExpression[70,73]
            callee: Identifier[70,71] name="a"
  body[1]: IfStatement[87,163]
    test: Literal[91,92] value=1 raw="1"
    consequent: BlockStatement[94,104]
      body: ExpressionStatement[98,102]
        expression: CallExpression[98,101]
          callee: Identifier[98,99] name="a"
    alternate: IfStatement[120,163]
      test: Literal[124,125] value=2 raw="2"
      consequent: BlockStatement[127,137]
        body: ExpressionStatement[131,135]
          expression: CallExpression[131,134]
            callee: Identifier[131,132] name="a"
      alternate: BlockStatement[153,163]
        body: ExpressionStatement[157,161]
          expression: CallExpression[157,160]
            callee: Identifier[157,158] name="a"
  body[2]: IfStatement[171,229]
    test: Literal[175,176] value=1 raw="1"
    consequent: ExpressionStatement[180,184]
      expression: CallExpression[180,183]
        callee: Identifier[180,181] name="a"
    alternate: IfStatement[197,229]
      test: Literal[201,202] value=2 raw="2"
      consequent: ExpressionStatement[206,210]
        expression: CallExpression[206,209]
          callee: Identifier[206,207] name="a"
      alternate: ExpressionStatement[225,229]
        expression: CallExpression[225,228]
          callee: Identifier[225,226] name="a"
  body[3]: IfStatement[237,295]
    test: Literal[241,242] value=1 raw="1"
    consequent: ExpressionStatement[246,250]
      expression: CallExpression[246,249]
        callee: Identifier[246,247] name="a"
    alternate: IfStatement[263,295]
      test: Literal[267,268] value=2 raw="2"
      consequent: ExpressionStatement[272,276]
        expression: CallExpression[272,275]
          callee: Identifier[272,273] name="a"
      alternate: ExpressionStatement[291,295]
        expression: CallExpression[291,294]
          callee: Identifier[291,292] name="a"
  body[4]: IfStatement[306,382]
    test: Literal[310,311] value=1 raw="1"
    consequent: BlockStatement[313,323]
      body: ExpressionStatement[317,321]
        expression: CallExpression[317,320]
          callee: Identifier[317,318] name="a"
    alternate: IfStatement[339,382]
      test: Literal[343,344] value=2 raw="2"
      consequent: BlockStatement[346,356]
        body: ExpressionStatement[350,354]
          expression: CallExpression[350,353]
            callee: Identifier[350,351] name="a"
      alternate: BlockStatement[372,382]
        body: ExpressionStatement[376,380]
          expression: CallExpression[376,379]
            callee: Identifier[376,377] name="a"
```

## prints {"mode":"beautify"}: code

```
if (1) {
  a();
} else if (2) {
  a();
} else {
  a();
}
if (1) {
  a();
} else if (2) {
  a();
} else {
  a();
}
if (1) a(); else if (2) a(); else a();
if (1) a(); else if (2) a(); else a();
if (1) {
  a();
} else if (2) {
  a();
} else {
  a();
}
```

## prints {"mode":"minify"}: code

```
if(1){a()}else if(2){a()}else{a()}if(1){a()}else if(2){a()}else{a()}if(1)a();else if(2)a();else a();if(1)a();else if(2)a();else a();if(1){a()}else if(2){a()}else{a()}
```

## prints {"mode":"copy"}: code

```
// 11
if (1) {
  a();
}

// 12
else if (2) {
  a();
}

// 13
else {
  a();
}

/* 21 */
if (1) {
  a();
}

/* 22 */
else if (2) {
  a();
}

/* 23 */
else {
  a();
}

// 31
if (1)
  a();

// 32
else if (2)
  a();

// 33
else
  a();

// 31
if (1)
  a();

// 32
else if (2)
  a();

// 33
else
  a();

/* 41 */ if (1) {
  a();
}

/* 42 */ else if (2) {
  a();
}

/* 43 */ else {
  a();
}

```

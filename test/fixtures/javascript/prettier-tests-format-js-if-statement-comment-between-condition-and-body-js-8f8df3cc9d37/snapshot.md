## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] {[7,8] comment[9,14|11,14|9,11]// name[17,24] ([24,25] name[25,28] )[28,29] ;[29,30] }[31,32] if[33,35] ([36,37] num[37,38] )[38,39] {[39,40] }[40,41] else[41,45] {[46,47] comment[48,53|50,53|48,50]// name[56,63] ([63,64] name[64,67] )[67,68] ;[68,69] }[70,71] if[73,75] ([76,77] num[77,78] )[78,79] comment[80,85|82,85|80,82]// {[86,87] name[90,97] ([97,98] name[98,101] )[101,102] ;[102,103] }[104,105] if[106,108] ([109,110] num[110,111] )[111,112] {[112,113] }[113,114] else[114,118] comment[119,124|121,124|119,121]// {[125,126] name[129,136] ([136,137] name[137,140] )[140,141] ;[141,142] }[143,144] if[146,148] ([149,150] num[150,151] )[151,152] comment[152,157|154,157|152,154]// {[158,159] name[162,169] ([169,170] name[170,173] )[173,174] ;[174,175] }[176,177] if[178,180] ([181,182] num[182,183] )[183,184] {[184,185] }[185,186] else[186,190] comment[190,195|192,195|190,192]// {[196,197] name[200,207] ([207,208] name[208,211] )[211,212] ;[212,213] }[214,215] if[217,219] ([220,221] num[221,222] )[222,223] comment[223,231|225,229|223,225]/* {[231,232] name[235,242] ([242,243] name[243,246] )[246,247] ;[247,248] }[249,250] if[251,253] ([254,255] num[255,256] )[256,257] {[257,258] }[258,259] else[259,263] comment[263,271|265,269|263,265]/* {[271,272] name[275,282] ([282,283] name[283,286] )[286,287] ;[287,288] }[289,290] end=291
```

## parses: tree

```
Program[0,291] sourceType="module"
  body[0]: IfStatement[0,32]
    test: Literal[4,5] value=1 raw="1"
    consequent: BlockStatement[7,32]
      body: ExpressionStatement[17,30]
        expression: CallExpression[17,29]
          callee: Identifier[17,24] name="doThing"
          arguments: Identifier[25,28] name="foo"
  body[1]: IfStatement[33,71]
    test: Literal[37,38] value=1 raw="1"
    consequent: BlockStatement[39,41]
    alternate: BlockStatement[46,71]
      body: ExpressionStatement[56,69]
        expression: CallExpression[56,68]
          callee: Identifier[56,63] name="doThing"
          arguments: Identifier[64,67] name="foo"
  body[2]: IfStatement[73,105]
    test: Literal[77,78] value=2 raw="2"
    consequent: BlockStatement[86,105]
      body: ExpressionStatement[90,103]
        expression: CallExpression[90,102]
          callee: Identifier[90,97] name="doThing"
          arguments: Identifier[98,101] name="foo"
  body[3]: IfStatement[106,144]
    test: Literal[110,111] value=2 raw="2"
    consequent: BlockStatement[112,114]
    alternate: BlockStatement[125,144]
      body: ExpressionStatement[129,142]
        expression: CallExpression[129,141]
          callee: Identifier[129,136] name="doThing"
          arguments: Identifier[137,140] name="foo"
  body[4]: IfStatement[146,177]
    test: Literal[150,151] value=3 raw="3"
    consequent: BlockStatement[158,177]
      body: ExpressionStatement[162,175]
        expression: CallExpression[162,174]
          callee: Identifier[162,169] name="doThing"
          arguments: Identifier[170,173] name="foo"
  body[5]: IfStatement[178,215]
    test: Literal[182,183] value=3 raw="3"
    consequent: BlockStatement[184,186]
    alternate: BlockStatement[196,215]
      body: ExpressionStatement[200,213]
        expression: CallExpression[200,212]
          callee: Identifier[200,207] name="doThing"
          arguments: Identifier[208,211] name="foo"
  body[6]: IfStatement[217,250]
    test: Literal[221,222] value=4 raw="4"
    consequent: BlockStatement[231,250]
      body: ExpressionStatement[235,248]
        expression: CallExpression[235,247]
          callee: Identifier[235,242] name="doThing"
          arguments: Identifier[243,246] name="foo"
  body[7]: IfStatement[251,290]
    test: Literal[255,256] value=4 raw="4"
    consequent: BlockStatement[257,259]
    alternate: BlockStatement[271,290]
      body: ExpressionStatement[275,288]
        expression: CallExpression[275,287]
          callee: Identifier[275,282] name="doThing"
          arguments: Identifier[283,286] name="foo"
```

## prints {"mode":"beautify"}: code

```
if (1) {
  doThing(foo);
}
if (1) {} else {
  doThing(foo);
}

if (2) {
  doThing(foo);
}
if (2) {} else {
  doThing(foo);
}

if (3) {
  doThing(foo);
}
if (3) {} else {
  doThing(foo);
}

if (4) {
  doThing(foo);
}
if (4) {} else {
  doThing(foo);
}
```

## prints {"mode":"minify"}: code

```
if(1){doThing(foo)}if(1){}else{doThing(foo)}if(2){doThing(foo)}if(2){}else{doThing(foo)}if(3){doThing(foo)}if(3){}else{doThing(foo)}if(4){doThing(foo)}if(4){}else{doThing(foo)}
```

## prints {"mode":"copy"}: code

```
if (1) { // 11
  doThing(foo);
}
if (1){}else { // 12
  doThing(foo);
}

if (2)
// 21
{
  doThing(foo);
}
if (2){}else
// 22
{
  doThing(foo);
}

if (3)// 31
{
  doThing(foo);
}
if (3){}else// 32
{
  doThing(foo);
}

if (4)/* 41 */{
  doThing(foo);
}
if (4){}else/* 42 */{
  doThing(foo);
}

```

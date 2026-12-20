## tokenizes: tokens

```
while[0,5] ([5,6] true[11,15] comment[20,24|22,24|20,22]// )[27,28] {[29,30] }[30,31] while[33,38] ([38,39] true[39,43] )[43,44] comment[44,48|46,48|44,46]// {[49,50] }[50,51] while[53,58] ([58,59] true[59,63] )[63,64] comment[65,70|67,70|65,67]// {[71,72] }[72,73] while[75,80] ([80,81] true[81,85] )[85,86] {[86,87] }[87,88] comment[88,92|90,92|88,90]// while[94,99] ([99,100] true[100,104] )[104,105] comment[105,110|107,108|105,107]/* {[110,111] }[111,112] while[114,119] ([119,120] true[123,127] comment[128,132|130,132|128,130]// &&[135,137] true[138,142] comment[143,148|145,148|143,145]// )[151,152] {[152,153] }[153,154] while[156,161] ([161,162] true[162,166] )[166,167] {[168,169] }[169,170] comment[171,175|173,175|171,173]// while[177,182] ([182,183] true[183,187] )[187,188] comment[189,196|191,194|189,191]/* ++/--[197,199] name[199,200] ;[200,201] while[203,208] ([208,209] num[209,210] )[210,211] comment[212,216|214,216|212,214]// name[219,222] ([222,223] )[223,224] ;[224,225] while[227,232] ([233,234] num[234,235] )[235,236] {[237,238] comment[238,248|240,248|238,240]// }[249,250] while[252,257] ([258,259] num[259,260] )[260,261] {[262,263] comment[266,276|268,276|266,268]// }[277,278] while[280,285] ([286,287] num[287,288] )[288,289] {[290,291] comment[291,304|293,302|291,293]/* }[304,305] while[307,312] ([313,314] ([314,315] num[315,316] ,[316,317] num[318,319] comment[319,332|321,330|319,321]/* )[332,333] )[333,334] {[335,336] }[336,337] end=338
```

## parses: tree

```
Program[0,338] sourceType="module"
  body[0]: WhileStatement[0,31]
    test: Literal[11,15] value=true raw="true"
    body: BlockStatement[29,31]
  body[1]: WhileStatement[33,51]
    test: Literal[39,43] value=true raw="true"
    body: BlockStatement[49,51]
  body[2]: WhileStatement[53,73]
    test: Literal[59,63] value=true raw="true"
    body: BlockStatement[71,73]
  body[3]: WhileStatement[75,88]
    test: Literal[81,85] value=true raw="true"
    body: BlockStatement[86,88]
  body[4]: WhileStatement[94,112]
    test: Literal[100,104] value=true raw="true"
    body: BlockStatement[110,112]
  body[5]: WhileStatement[114,154]
    test: LogicalExpression[123,142] operator="&&"
      left: Literal[123,127] value=true raw="true"
      right: Literal[138,142] value=true raw="true"
    body: BlockStatement[152,154]
  body[6]: WhileStatement[156,170]
    test: Literal[162,166] value=true raw="true"
    body: BlockStatement[168,170]
  body[7]: WhileStatement[177,201]
    test: Literal[183,187] value=true raw="true"
    body: ExpressionStatement[197,201]
      expression: UpdateExpression[197,200] prefix operator="++"
        argument: Identifier[199,200] name="x"
  body[8]: WhileStatement[203,225]
    test: Literal[209,210] value=1 raw="1"
    body: ExpressionStatement[219,225]
      expression: CallExpression[219,224]
        callee: Identifier[219,222] name="foo"
  body[9]: WhileStatement[227,250]
    test: Literal[234,235] value=0 raw="0"
    body: BlockStatement[237,250]
  body[10]: WhileStatement[252,278]
    test: Literal[259,260] value=0 raw="0"
    body: BlockStatement[262,278]
  body[11]: WhileStatement[280,305]
    test: Literal[287,288] value=0 raw="0"
    body: BlockStatement[290,305]
  body[12]: WhileStatement[307,337]
    test: SequenceExpression[315,319]
      expressions[0]: Literal[315,316] value=0 raw="0"
      expressions[1]: Literal[318,319] value=0 raw="0"
    body: BlockStatement[335,337]
```

## prints {"mode":"beautify"}: code

```
while (true) {}

while (true) {}

while (true) {}

while (true) {}
while (true) {}

while (true && true) {}

while (true) {}
while (true) ++x;

while (1) foo();

while (0) {}

while (0) {}

while (0) {}

while (0, 0) {}
```

## prints {"mode":"minify"}: code

```
while(true){}while(true){}while(true){}while(true){}while(true){}while(true&&true){}while(true){}while(true)++x;while(1)foo();while(0){}while(0){}while(0){}while(0,0){}
```

## prints {"mode":"copy"}: code

```
while(
    true
    // 1
  ) {}

while(true)// 2
{}

while(true)
// 22
{}

while(true){}// 3

while(true)/*4*/{}

while(
  true // 5
  && true // 52
  ){}

while(true) {} // 6

while(true) /* 7 */ ++x;

while(1) // 8
  foo();

while (0) {// comment
}

while (0) {
  // comment
}

while (0) {/* comment */}

while ((0, 0/* comment */)) {}

```

## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] )[24,25] {[26,27] name[28,29] ++/--[29,31] ;[31,32] }[33,34] function[35,43] name[44,48] ([48,49] )[49,50] {[51,52] return[53,59] name[60,61] </>/<=/>=[62,63] num[64,65] ;[65,66] }[67,68] ([69,70] name[70,73] ([73,74] )[74,75] ,[75,76] !/~[77,78] name[78,82] ([82,83] )[83,84] )[84,85] ?[86,87] name[88,95] .[95,96] name[96,99] ([99,100] string[100,103|101,102]="a" ,[103,104] name[105,106] )[106,107] :[108,109] name[110,117] .[117,118] name[118,121] ([121,122] string[122,125|123,124]="b" ,[125,126] name[127,128] )[128,129] ;[129,130] ([131,132] name[132,135] ([135,136] )[136,137] ,[137,138] !/~[139,140] name[140,144] ([144,145] )[145,146] )[146,147] ?[148,149] name[150,157] .[157,158] name[158,161] ([161,162] string[162,165|163,164]="a" ,[165,166] name[167,168] )[168,169] :[170,171] name[172,179] .[179,180] name[180,183] ([183,184] string[184,187|185,186]="b" ,[187,188] name[189,190] )[190,191] ;[191,192] ([193,194] name[194,197] ([197,198] )[198,199] ,[199,200] !/~[201,202] ++/--[203,205] name[205,206] )[206,207] ?[208,209] name[210,217] .[217,218] name[218,221] ([221,222] string[222,225|223,224]="c" ,[225,226] name[227,228] )[228,229] :[230,231] name[232,239] .[239,240] name[240,243] ([243,244] string[244,247|245,246]="d" ,[247,248] name[249,250] )[250,251] ;[251,252] var[253,256] name[257,258] =[259,260] num[261,262] ;[262,263] ([264,265] name[265,268] ([268,269] )[269,270] ,[270,271] !/~[272,273] ([273,274] name[274,275] ||[276,278] name[279,280] )[280,281] )[281,282] ?[283,284] name[285,292] .[292,293] name[293,296] ([296,297] string[297,300|298,299]="e" ,[300,301] name[302,303] )[303,304] :[305,306] name[307,314] .[314,315] name[315,318] ([318,319] string[319,322|320,321]="f" ,[322,323] name[324,325] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,34]
    id: Identifier[20,23] name="inc"
    body: BlockStatement[26,34]
      body: ExpressionStatement[28,32]
        expression: UpdateExpression[28,31] operator="++"
          argument: Identifier[28,29] name="n"
  body[2]: FunctionDeclaration[35,68]
    id: Identifier[44,48] name="test"
    body: BlockStatement[51,68]
      body: ReturnStatement[53,66]
        argument: BinaryExpression[60,65] operator=">"
          left: Identifier[60,61] name="n"
          right: Literal[64,65] value=1 raw="1"
  body[3]: ExpressionStatement[69,130]
    expression: ConditionalExpression[69,129]
      test: SequenceExpression[70,84]
        expressions[0]: CallExpression[70,75]
          callee: Identifier[70,73] name="inc"
        expressions[1]: UnaryExpression[77,84] prefix operator="!"
          argument: CallExpression[78,84]
            callee: Identifier[78,82] name="test"
      consequent: CallExpression[88,107]
        callee: MemberExpression[88,99]
          object: Identifier[88,95] name="console"
          property: Identifier[96,99] name="log"
        arguments[0]: Literal[100,103] value="a" raw="\"a\""
        arguments[1]: Identifier[105,106] name="n"
      alternate: CallExpression[110,129]
        callee: MemberExpression[110,121]
          object: Identifier[110,117] name="console"
          property: Identifier[118,121] name="log"
        arguments[0]: Literal[122,125] value="b" raw="\"b\""
        arguments[1]: Identifier[127,128] name="n"
  body[4]: ExpressionStatement[131,192]
    expression: ConditionalExpression[131,191]
      test: SequenceExpression[132,146]
        expressions[0]: CallExpression[132,137]
          callee: Identifier[132,135] name="inc"
        expressions[1]: UnaryExpression[139,146] prefix operator="!"
          argument: CallExpression[140,146]
            callee: Identifier[140,144] name="test"
      consequent: CallExpression[150,169]
        callee: MemberExpression[150,161]
          object: Identifier[150,157] name="console"
          property: Identifier[158,161] name="log"
        arguments[0]: Literal[162,165] value="a" raw="\"a\""
        arguments[1]: Identifier[167,168] name="n"
      alternate: CallExpression[172,191]
        callee: MemberExpression[172,183]
          object: Identifier[172,179] name="console"
          property: Identifier[180,183] name="log"
        arguments[0]: Literal[184,187] value="b" raw="\"b\""
        arguments[1]: Identifier[189,190] name="n"
  body[5]: ExpressionStatement[193,252]
    expression: ConditionalExpression[193,251]
      test: SequenceExpression[194,206]
        expressions[0]: CallExpression[194,199]
          callee: Identifier[194,197] name="inc"
        expressions[1]: UnaryExpression[201,206] prefix operator="!"
          argument: UpdateExpression[203,206] prefix operator="--"
            argument: Identifier[205,206] name="n"
      consequent: CallExpression[210,229]
        callee: MemberExpression[210,221]
          object: Identifier[210,217] name="console"
          property: Identifier[218,221] name="log"
        arguments[0]: Literal[222,225] value="c" raw="\"c\""
        arguments[1]: Identifier[227,228] name="n"
      alternate: CallExpression[232,251]
        callee: MemberExpression[232,243]
          object: Identifier[232,239] name="console"
          property: Identifier[240,243] name="log"
        arguments[0]: Literal[244,247] value="d" raw="\"d\""
        arguments[1]: Identifier[249,250] name="n"
  body[6]: VariableDeclaration[253,263] kind="var"
    declarations: VariableDeclarator[257,262]
      id: Identifier[257,258] name="k"
      init: Literal[261,262] value=0 raw="0"
  body[7]: ExpressionStatement[264,327]
    expression: ConditionalExpression[264,326]
      test: SequenceExpression[265,281]
        expressions[0]: CallExpression[265,270]
          callee: Identifier[265,268] name="inc"
        expressions[1]: UnaryExpression[272,281] prefix operator="!"
          argument: LogicalExpression[274,280] operator="||"
            left: Identifier[274,275] name="n"
            right: Identifier[279,280] name="k"
      consequent: CallExpression[285,304]
        callee: MemberExpression[285,296]
          object: Identifier[285,292] name="console"
          property: Identifier[293,296] name="log"
        arguments[0]: Literal[297,300] value="e" raw="\"e\""
        arguments[1]: Identifier[302,303] name="n"
      alternate: CallExpression[307,326]
        callee: MemberExpression[307,318]
          object: Identifier[307,314] name="console"
          property: Identifier[315,318] name="log"
        arguments[0]: Literal[319,322] value="f" raw="\"f\""
        arguments[1]: Identifier[324,325] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function inc() {
  n++;
}
function test() {
  return n > 1;
}
(inc(), !test()) ? console.log("a", n) : console.log("b", n);
(inc(), !test()) ? console.log("a", n) : console.log("b", n);
(inc(), !--n) ? console.log("c", n) : console.log("d", n);
var k = 0;
(inc(), !(n || k)) ? console.log("e", n) : console.log("f", n);
```

## prints {"mode":"minify"}: code

```
var n=0;function inc(){n++}function test(){return n>1}(inc(),!test())?console.log("a",n):console.log("b",n);(inc(),!test())?console.log("a",n):console.log("b",n);(inc(),!--n)?console.log("c",n):console.log("d",n);var k=0;(inc(),!(n||k))?console.log("e",n):console.log("f",n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function inc(){n++}function test(){return n>1}inc(),test()?console.log("b",n):console.log("a",n),inc(),test()?console.log("b",n):console.log("a",n),inc(),--n?console.log("d",n):console.log("c",n);var k=0;inc(),!n&&!k?console.log("e",n):console.log("f",n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function inc() { n++; }
function test() { return n > 1; }
(inc(), !test()) ? console.log("a", n) : console.log("b", n);
(inc(), !test()) ? console.log("a", n) : console.log("b", n);
(inc(), ! --n) ? console.log("c", n) : console.log("d", n);
var k = 0;
(inc(), !(n || k)) ? console.log("e", n) : console.log("f", n);

```

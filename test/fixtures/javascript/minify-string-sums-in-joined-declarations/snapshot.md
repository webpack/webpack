## tokenizes: tokens

```
comment[0,65|2,65|0,2]// function[66,74] name[75,80] ([80,81] )[81,82] {[83,84] return[86,92] string[93,96|94,95]="v" ;[96,97] }[98,99] var[100,103] name[104,109] =[110,111] num[112,113] +/-[114,115] num[116,117] +/-[118,119] string[120,125|121,124]="boo" ;[125,126] var[127,130] name[131,137] =[138,139] name[140,145] ([145,146] )[146,147] +/-[148,149] num[150,151] +/-[152,153] string[154,157|155,156]="X" +/-[158,159] num[160,161] +/-[162,163] string[164,169|165,168]="boo" ;[169,170] name[171,174] name[175,180] =[181,182] name[183,188] ([188,189] )[189,190] +/-[191,192] string[193,196|194,195]="a" ;[196,197] name[198,201] name[202,208] =[209,210] name[211,216] ([216,217] )[217,218] +/-[219,220] string[221,224|222,223]="Y" +/-[225,226] num[227,228] +/-[229,230] string[231,236|232,235]="bar" +/-[237,238] num[239,240] ;[240,241] const[242,247] name[248,252] =[253,254] [[255,256] name[256,261] ([261,262] )[262,263] +/-[264,265] string[266,269|267,268]="L" +/-[270,271] num[272,273] +/-[274,275] string[276,279|277,278]="l" ][279,280] ;[280,281] const[282,287] name[288,294] =[295,296] {[297,298] name[299,302] :[302,303] name[304,309] ([309,310] )[310,311] +/-[312,313] string[314,317|315,316]="N" +/-[318,319] num[320,321] +/-[322,323] string[324,327|325,326]="n" ,[327,328] name[329,333] :[333,334] name[335,341] ([341,342] name[342,347] ([347,348] )[348,349] +/-[350,351] string[352,355|353,354]="C" +/-[356,357] num[358,359] )[359,360] }[361,362] ;[362,363] name[364,371] .[371,372] name[372,375] ([375,376] name[376,381] ,[381,382] name[383,389] ,[389,390] name[391,396] ,[396,397] name[398,404] ,[404,405] name[406,410] .[410,411] name[411,415] ([415,416] )[416,417] ,[417,418] name[419,425] .[425,426] name[426,429] ,[429,430] name[431,437] .[437,438] name[438,442] )[442,443] ;[443,444] end=445
```

## parses: tree

```
Program[0,445] sourceType="module"
  body[0]: FunctionDeclaration[66,99]
    id: Identifier[75,80] name="value"
    body: BlockStatement[83,99]
      body: ReturnStatement[86,97]
        argument: Literal[93,96] value="v" raw="\"v\""
  body[1]: VariableDeclaration[100,126] kind="var"
    declarations: VariableDeclarator[104,125]
      id: Identifier[104,109] name="first"
      init: BinaryExpression[112,125] operator="+"
        left: BinaryExpression[112,117] operator="+"
          left: Literal[112,113] value=2 raw="2"
          right: Literal[116,117] value=3 raw="3"
        right: Literal[120,125] value="boo" raw="\"boo\""
  body[2]: VariableDeclaration[127,170] kind="var"
    declarations: VariableDeclarator[131,169]
      id: Identifier[131,137] name="second"
      init: BinaryExpression[140,169] operator="+"
        left: BinaryExpression[140,161] operator="+"
          left: BinaryExpression[140,157] operator="+"
            left: BinaryExpression[140,151] operator="+"
              left: CallExpression[140,147]
                callee: Identifier[140,145] name="value"
              right: Literal[150,151] value=2 raw="2"
            right: Literal[154,157] value="X" raw="\"X\""
          right: Literal[160,161] value=3 raw="3"
        right: Literal[164,169] value="boo" raw="\"boo\""
  body[3]: VariableDeclaration[171,197] kind="let"
    declarations: VariableDeclarator[175,196]
      id: Identifier[175,180] name="third"
      init: BinaryExpression[183,196] operator="+"
        left: CallExpression[183,190]
          callee: Identifier[183,188] name="value"
        right: Literal[193,196] value="a" raw="\"a\""
  body[4]: VariableDeclaration[198,241] kind="let"
    declarations: VariableDeclarator[202,240]
      id: Identifier[202,208] name="fourth"
      init: BinaryExpression[211,240] operator="+"
        left: BinaryExpression[211,236] operator="+"
          left: BinaryExpression[211,228] operator="+"
            left: BinaryExpression[211,224] operator="+"
              left: CallExpression[211,218]
                callee: Identifier[211,216] name="value"
              right: Literal[221,224] value="Y" raw="\"Y\""
            right: Literal[227,228] value=4 raw="4"
          right: Literal[231,236] value="bar" raw="\"bar\""
        right: Literal[239,240] value=5 raw="5"
  body[5]: VariableDeclaration[242,281] kind="const"
    declarations: VariableDeclarator[248,280]
      id: Identifier[248,252] name="list"
      init: ArrayExpression[255,280]
        elements: BinaryExpression[256,279] operator="+"
          left: BinaryExpression[256,273] operator="+"
            left: BinaryExpression[256,269] operator="+"
              left: CallExpression[256,263]
                callee: Identifier[256,261] name="value"
              right: Literal[266,269] value="L" raw="\"L\""
            right: Literal[272,273] value=1 raw="1"
          right: Literal[276,279] value="l" raw="\"l\""
  body[6]: VariableDeclaration[282,363] kind="const"
    declarations: VariableDeclarator[288,362]
      id: Identifier[288,294] name="nested"
      init: ObjectExpression[297,362]
        properties[0]: Property[299,327] kind="init"
          key: Identifier[299,302] name="sum"
          value: BinaryExpression[304,327] operator="+"
            left: BinaryExpression[304,321] operator="+"
              left: BinaryExpression[304,317] operator="+"
                left: CallExpression[304,311]
                  callee: Identifier[304,309] name="value"
                right: Literal[314,317] value="N" raw="\"N\""
              right: Literal[320,321] value=6 raw="6"
            right: Literal[324,327] value="n" raw="\"n\""
        properties[1]: Property[329,360] kind="init"
          key: Identifier[329,333] name="call"
          value: CallExpression[335,360]
            callee: Identifier[335,341] name="String"
            arguments: BinaryExpression[342,359] operator="+"
              left: BinaryExpression[342,355] operator="+"
                left: CallExpression[342,349]
                  callee: Identifier[342,347] name="value"
                right: Literal[352,355] value="C" raw="\"C\""
              right: Literal[358,359] value=7 raw="7"
  body[7]: ExpressionStatement[364,444]
    expression: CallExpression[364,443]
      callee: MemberExpression[364,375]
        object: Identifier[364,371] name="console"
        property: Identifier[372,375] name="log"
      arguments[0]: Identifier[376,381] name="first"
      arguments[1]: Identifier[383,389] name="second"
      arguments[2]: Identifier[391,396] name="third"
      arguments[3]: Identifier[398,404] name="fourth"
      arguments[4]: CallExpression[406,417]
        callee: MemberExpression[406,415]
          object: Identifier[406,410] name="list"
          property: Identifier[411,415] name="join"
      arguments[5]: MemberExpression[419,429]
        object: Identifier[419,425] name="nested"
        property: Identifier[426,429] name="sum"
      arguments[6]: MemberExpression[431,442]
        object: Identifier[431,437] name="nested"
        property: Identifier[438,442] name="call"
```

## prints {"mode":"beautify"}: code

```
function value() {
  return "v";
}
var first = 2 + 3 + "boo";
var second = value() + 2 + "X" + 3 + "boo";
let third = value() + "a";
let fourth = value() + "Y" + 4 + "bar" + 5;
const list = [value() + "L" + 1 + "l"];
const nested = {
  sum: value() + "N" + 6 + "n",
  call: String(value() + "C" + 7),
};
console.log(first, second, third, fourth, list.join(), nested.sum, nested.call);
```

## prints {"mode":"minify"}: code

```
function value(){return"v"}var first=2+3+"boo";var second=value()+2+"X"+3+"boo";let third=value()+"a";let fourth=value()+"Y"+4+"bar"+5;const list=[value()+"L"+1+"l"];const nested={sum:value()+"N"+6+"n",call:String(value()+"C"+7)};console.log(first,second,third,fourth,list.join(),nested.sum,nested.call);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function value(){return"v"}var first="5boo",second=value()+2+"X3boo";let third=value()+"a",fourth=value()+"Y4bar5";const list=[value()+"L1l"],nested={sum:value()+"N6n",call:value()+"C7"};console.log(first,second,third,fourth,list.join(),nested.sum,nested.call);
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
var o=`v2X3boo`;let l=`va`,n=`vY4bar5`,t=[`vL1l`],a={sum:`vN6n`,call:`vC7`};console.log(`5boo`,o,l,n,t.join(),a.sum,a.call);
```

## prints {"mode":"minify","compress":{"unused":false,"reduce_vars":false},"mangle":false}: code

```
function value(){return"v"}var first="5boo",second=value()+2+"X3boo";let third=value()+"a",fourth=value()+"Y4bar5";const list=[value()+"L1l"],nested={sum:value()+"N6n",call:value()+"C7"};console.log(first,second,third,fourth,list.join(),nested.sum,nested.call);
```

## prints {"mode":"copy"}: code

```
// A declaration joining the one before it adds its strings once.
function value() {
	return "v";
}
var first = 2 + 3 + "boo";
var second = value() + 2 + "X" + 3 + "boo";
let third = value() + "a";
let fourth = value() + "Y" + 4 + "bar" + 5;
const list = [value() + "L" + 1 + "l"];
const nested = { sum: value() + "N" + 6 + "n", call: String(value() + "C" + 7) };
console.log(first, second, third, fourth, list.join(), nested.sum, nested.call);

```

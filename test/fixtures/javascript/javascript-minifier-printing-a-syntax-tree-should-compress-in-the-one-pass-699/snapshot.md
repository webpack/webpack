## tokenizes: tokens

```
new[0,3] name[4,11] ([11,12] function[12,20] ([20,21] )[21,22] {[22,23] name[23,24] ([24,25] )[25,26] }[26,27] )[27,28] ;[28,29] new[29,32] name[33,38] ([38,39] num[39,40] ,[40,41] {[41,42] }[42,43] )[43,44] ;[44,45] new[45,48] name[49,56] ([56,57] num[57,58] )[58,59] ;[59,60] new[60,63] name[64,72] ;[72,73] new[73,76] name[77,91] ([91,92] num[92,93] )[93,94] ;[94,95] name[95,101] ([101,102] string[102,105|103,104]="(" )[105,106] ;[106,107] name[107,116] ([116,117] string[117,120|118,119]="%" )[120,121] ;[121,122] new[122,125] name[126,134] ;[134,135] name[135,144] ([144,145] num[145,146] )[146,147] ;[147,148] name[148,158] ([158,159] num[159,160] )[160,161] ;[161,162] new[162,165] name[166,175] ([175,176] [[176,177] num[177,178] ,[178,179] num[179,180] ][180,181] )[181,182] ;[182,183] new[183,186] name[187,196] ([196,197] [[197,198] num[198,200]=1n ][200,201] )[201,202] ;[202,203] new[203,206] name[207,218] ([218,219] num[219,220] )[220,221] ;[221,222] new[222,225] name[226,235] ;[235,236] name[236,241] ([241,242] string[242,245|243,244]="a" )[245,246] ;[246,247] name[247,253] ([253,254] string[254,257|255,256]="a" )[257,258] ;[258,259] name[259,267] ([267,268] string[268,271|269,270]="a" )[271,272] ;[272,273] name[273,274] =[274,275] num[275,276] end=276
```

## parses: tree

```
Program[0,276] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: NewExpression[0,28]
      callee: Identifier[4,11] name="Promise"
      arguments: FunctionExpression[12,27]
        body: BlockStatement[22,27]
          body: ExpressionStatement[23,26]
            expression: CallExpression[23,26]
              callee: Identifier[23,24] name="g"
  body[1]: ExpressionStatement[29,45]
    expression: NewExpression[29,44]
      callee: Identifier[33,38] name="Proxy"
      arguments[0]: Literal[39,40] value=1 raw="1"
      arguments[1]: ObjectExpression[41,43]
  body[2]: ExpressionStatement[45,60]
    expression: NewExpression[45,59]
      callee: Identifier[49,56] name="WeakRef"
      arguments: Literal[57,58] value=1 raw="1"
  body[3]: ExpressionStatement[60,73]
    expression: NewExpression[60,72]
      callee: Identifier[64,72] name="Iterator"
  body[4]: ExpressionStatement[73,95]
    expression: NewExpression[73,94]
      callee: Identifier[77,91] name="AggregateError"
      arguments: Literal[92,93] value=1 raw="1"
  body[5]: ExpressionStatement[95,107]
    expression: CallExpression[95,106]
      callee: Identifier[95,101] name="RegExp"
      arguments: Literal[102,105] value="(" raw="\"(\""
  body[6]: ExpressionStatement[107,122]
    expression: CallExpression[107,121]
      callee: Identifier[107,116] name="decodeURI"
      arguments: Literal[117,120] value="%" raw="\"%\""
  body[7]: ExpressionStatement[122,135]
    expression: NewExpression[122,134]
      callee: Identifier[126,134] name="parseInt"
  body[8]: ExpressionStatement[135,148]
    expression: CallExpression[135,147]
      callee: Identifier[135,144] name="Int8Array"
      arguments: Literal[145,146] value=1 raw="1"
  body[9]: ExpressionStatement[148,162]
    expression: CallExpression[148,161]
      callee: Identifier[148,158] name="Uint8Array"
      arguments: Literal[159,160] value=1 raw="1"
  body[10]: ExpressionStatement[162,183]
    expression: NewExpression[162,182]
      callee: Identifier[166,175] name="Int8Array"
      arguments: ArrayExpression[176,181]
        elements[0]: Literal[177,178] value=1 raw="1"
        elements[1]: Literal[179,180] value=2 raw="2"
  body[11]: ExpressionStatement[183,203]
    expression: NewExpression[183,202]
      callee: Identifier[187,196] name="Int8Array"
      arguments: ArrayExpression[197,201]
        elements: Literal[198,200] value=1n raw="1n"
  body[12]: ExpressionStatement[203,222]
    expression: NewExpression[203,221]
      callee: Identifier[207,218] name="ArrayBuffer"
      arguments: Literal[219,220] value=8 raw="8"
  body[13]: ExpressionStatement[222,236]
    expression: NewExpression[222,235]
      callee: Identifier[226,235] name="TypeError"
  body[14]: ExpressionStatement[236,247]
    expression: CallExpression[236,246]
      callee: Identifier[236,241] name="Error"
      arguments: Literal[242,245] value="a" raw="\"a\""
  body[15]: ExpressionStatement[247,259]
    expression: CallExpression[247,258]
      callee: Identifier[247,253] name="escape"
      arguments: Literal[254,257] value="a" raw="\"a\""
  body[16]: ExpressionStatement[259,273]
    expression: CallExpression[259,272]
      callee: Identifier[259,267] name="parseInt"
      arguments: Literal[268,271] value="a" raw="\"a\""
  body[17]: ExpressionStatement[273,276]
    expression: AssignmentExpression[273,276] operator="="
      left: Identifier[273,274] name="x"
      right: Literal[275,276] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new Promise(
  function () {
    g();
  }
);
new Proxy(1, {});
new WeakRef(1);
new Iterator();
new AggregateError(1);
RegExp("(");
decodeURI("%");
new parseInt();
Int8Array(1);
Uint8Array(1);
new Int8Array([1, 2]);
new Int8Array([1n]);
new ArrayBuffer(8);
new TypeError();
Error("a");
escape("a");
parseInt("a");
x = 1;
```

## prints {"mode":"minify"}: code

```
new Promise(function(){g()});new Proxy(1,{});new WeakRef(1);new Iterator;new AggregateError(1);RegExp("(");decodeURI("%");new parseInt;Int8Array(1);Uint8Array(1);new Int8Array([1,2]);new Int8Array([1n]);new ArrayBuffer(8);new TypeError;Error("a");escape("a");parseInt("a");x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026,"unsafe":true},"mangle":{"toplevel":false}}: code

```
new Promise(function(){g()}),new Proxy(1,{}),new WeakRef(1),new Iterator,AggregateError(1),RegExp("("),decodeURI("%"),new parseInt,Int8Array(1),Uint8Array(1),new Int8Array([1n]),x=1;
```

## prints {"mode":"copy"}: code

```
new Promise(function(){g()});new Proxy(1,{});new WeakRef(1);new Iterator;new AggregateError(1);RegExp("(");decodeURI("%");new parseInt;Int8Array(1);Uint8Array(1);new Int8Array([1,2]);new Int8Array([1n]);new ArrayBuffer(8);new TypeError;Error("a");escape("a");parseInt("a");x=1
```

## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,87] ,[87,88] name[89,91] ;[91,92] var[93,96] name[97,100] =[101,102] [[103,104] ][104,105] ;[105,106] var[107,110] name[111,114] =[115,116] {[117,118] name[119,124] :[124,125] num[126,127] }[128,129] ;[129,130] var[131,134] name[135,137] =[138,139] function[140,148] ([149,150] name[150,151] )[151,152] {[153,154] name[155,158] .[158,159] name[159,163] ([163,164] name[164,165] )[165,166] ;[166,167] return[168,174] name[175,176] ;[176,177] }[178,179] ;[179,180] var[181,184] name[185,190] =[191,192] num[193,194] ;[194,195] name[196,201] =[202,203] name[204,208] .[208,209] name[209,212] ([212,213] name[213,218] ,[218,219] num[220,221] )[221,222] ;[222,223] ([224,225] name[225,227] =[228,229] name[230,233] )[233,234] [[234,235] name[235,237] =[238,239] name[240,242] ([242,243] string[243,250|244,249]="value" )[250,251] ][251,252] =[253,254] name[255,259] .[259,260] name[260,263] ([263,264] name[264,266] [[266,267] name[267,269] ][269,270] ,[270,271] name[272,274] ([274,275] num[275,276] )[276,277] )[277,278] ;[278,279] name[280,287] .[287,288] name[288,291] ([291,292] name[292,297] ,[297,298] name[299,302] .[302,303] name[303,308] ,[308,309] name[310,314] .[314,315] name[315,318] ([318,319] num[319,320] ,[320,321] name[322,326] .[326,327] name[327,330] ([330,331] num[331,332] ,[332,333] num[334,335] )[335,336] )[336,337] ,[337,338] name[339,343] .[343,344] name[344,347] ([347,348] ([348,349] +/-[349,350] num[350,351] )[351,352] ,[352,353] num[354,355] )[355,356] ,[356,357] name[358,362] .[362,363] name[363,366] ([366,367] name[367,369] ([369,370] num[370,371] )[371,372] ,[372,373] name[374,376] ([376,377] num[377,378] )[378,379] )[379,380] ,[380,381] name[382,386] .[386,387] name[387,390] ([390,391] num[391,392] ,[392,393] +/-[394,395] num[395,396] )[396,397] ,[397,398] ([399,400] name[400,405] =[406,407] name[408,412] .[412,413] name[413,416] ([416,417] name[417,422] ,[422,423] num[424,425] )[425,426] )[426,427] +/-[428,429] num[430,431] ,[431,432] name[433,436] .[436,437] name[437,441] ([441,442] )[442,443] )[443,444] ;[444,445] end=446
```

## parses: tree

```
Program[0,446] sourceType="module"
  body[0]: VariableDeclaration[81,92] kind="var"
    declarations[0]: VariableDeclarator[85,87]
      id: Identifier[85,87] name="_a"
    declarations[1]: VariableDeclarator[89,91]
      id: Identifier[89,91] name="_b"
  body[1]: VariableDeclaration[93,106] kind="var"
    declarations: VariableDeclarator[97,105]
      id: Identifier[97,100] name="log"
      init: ArrayExpression[103,105]
  body[2]: VariableDeclaration[107,130] kind="var"
    declarations: VariableDeclarator[111,129]
      id: Identifier[111,114] name="box"
      init: ObjectExpression[117,129]
        properties: Property[119,127] kind="init"
          key: Identifier[119,124] name="value"
          value: Literal[126,127] value=3 raw="3"
  body[3]: VariableDeclaration[131,180] kind="var"
    declarations: VariableDeclarator[135,179]
      id: Identifier[135,137] name="of"
      init: FunctionExpression[140,179]
        params: Identifier[150,151] name="x"
        body: BlockStatement[153,179]
          body[0]: ExpressionStatement[155,167]
            expression: CallExpression[155,166]
              callee: MemberExpression[155,163]
                object: Identifier[155,158] name="log"
                property: Identifier[159,163] name="push"
              arguments: Identifier[164,165] name="x"
          body[1]: ReturnStatement[168,177]
            argument: Identifier[175,176] name="x"
  body[4]: VariableDeclaration[181,195] kind="var"
    declarations: VariableDeclarator[185,194]
      id: Identifier[185,190] name="count"
      init: Literal[193,194] value=2 raw="2"
  body[5]: ExpressionStatement[196,223]
    expression: AssignmentExpression[196,222] operator="="
      left: Identifier[196,201] name="count"
      right: CallExpression[204,222]
        callee: MemberExpression[204,212]
          object: Identifier[204,208] name="Math"
          property: Identifier[209,212] name="pow"
        arguments[0]: Identifier[213,218] name="count"
        arguments[1]: Literal[220,221] value=3 raw="3"
  body[6]: ExpressionStatement[224,279]
    expression: AssignmentExpression[224,278] operator="="
      left: MemberExpression[224,252] computed
        object: AssignmentExpression[225,233] operator="="
          left: Identifier[225,227] name="_a"
          right: Identifier[230,233] name="box"
        property: AssignmentExpression[235,251] operator="="
          left: Identifier[235,237] name="_b"
          right: CallExpression[240,251]
            callee: Identifier[240,242] name="of"
            arguments: Literal[243,250] value="value" raw="\"value\""
      right: CallExpression[255,278]
        callee: MemberExpression[255,263]
          object: Identifier[255,259] name="Math"
          property: Identifier[260,263] name="pow"
        arguments[0]: MemberExpression[264,270] computed
          object: Identifier[264,266] name="_a"
          property: Identifier[267,269] name="_b"
        arguments[1]: CallExpression[272,277]
          callee: Identifier[272,274] name="of"
          arguments: Literal[275,276] value=2 raw="2"
  body[7]: ExpressionStatement[280,445]
    expression: CallExpression[280,444]
      callee: MemberExpression[280,291]
        object: Identifier[280,287] name="console"
        property: Identifier[288,291] name="log"
      arguments[0]: Identifier[292,297] name="count"
      arguments[1]: MemberExpression[299,308]
        object: Identifier[299,302] name="box"
        property: Identifier[303,308] name="value"
      arguments[2]: CallExpression[310,337]
        callee: MemberExpression[310,318]
          object: Identifier[310,314] name="Math"
          property: Identifier[315,318] name="pow"
        arguments[0]: Literal[319,320] value=2 raw="2"
        arguments[1]: CallExpression[322,336]
          callee: MemberExpression[322,330]
            object: Identifier[322,326] name="Math"
            property: Identifier[327,330] name="pow"
          arguments[0]: Literal[331,332] value=3 raw="3"
          arguments[1]: Literal[334,335] value=2 raw="2"
      arguments[3]: CallExpression[339,356]
        callee: MemberExpression[339,347]
          object: Identifier[339,343] name="Math"
          property: Identifier[344,347] name="pow"
        arguments[0]: UnaryExpression[349,351] prefix operator="-"
          argument: Literal[350,351] value=2 raw="2"
        arguments[1]: Literal[354,355] value=2 raw="2"
      arguments[4]: CallExpression[358,380]
        callee: MemberExpression[358,366]
          object: Identifier[358,362] name="Math"
          property: Identifier[363,366] name="pow"
        arguments[0]: CallExpression[367,372]
          callee: Identifier[367,369] name="of"
          arguments: Literal[370,371] value=2 raw="2"
        arguments[1]: CallExpression[374,379]
          callee: Identifier[374,376] name="of"
          arguments: Literal[377,378] value=5 raw="5"
      arguments[5]: CallExpression[382,397]
        callee: MemberExpression[382,390]
          object: Identifier[382,386] name="Math"
          property: Identifier[387,390] name="pow"
        arguments[0]: Literal[391,392] value=2 raw="2"
        arguments[1]: UnaryExpression[394,396] prefix operator="-"
          argument: Literal[395,396] value=1 raw="1"
      arguments[6]: BinaryExpression[399,431] operator="+"
        left: AssignmentExpression[400,426] operator="="
          left: Identifier[400,405] name="count"
          right: CallExpression[408,426]
            callee: MemberExpression[408,416]
              object: Identifier[408,412] name="Math"
              property: Identifier[413,416] name="pow"
            arguments[0]: Identifier[417,422] name="count"
            arguments[1]: Literal[424,425] value=2 raw="2"
        right: Literal[430,431] value=1 raw="1"
      arguments[7]: CallExpression[433,443]
        callee: MemberExpression[433,441]
          object: Identifier[433,436] name="log"
          property: Identifier[437,441] name="join"
```

## prints {"mode":"beautify"}: code

```
var _a, _b;
var log = [];
var box = { value: 3 };
var of = function (x) {
  log.push(x);
  return x;
};
var count = 2;
count = Math.pow(count, 3);
(_a = box)[_b = of("value")] = Math.pow(_a[_b], of(2));
console.log(
  count,
  box.value,
  Math.pow(2, Math.pow(3, 2)),
  Math.pow(-2, 2),
  Math.pow(of(2), of(5)),
  Math.pow(2, -1),
  (count = Math.pow(count, 2)) + 1,
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var _a,_b;var log=[];var box={value:3};var of=function(x){log.push(x);return x};var count=2;count=Math.pow(count,3);(_a=box)[_b=of("value")]=Math.pow(_a[_b],of(2));console.log(count,box.value,Math.pow(2,Math.pow(3,2)),Math.pow(-2,2),Math.pow(of(2),of(5)),Math.pow(2,-1),(count=Math.pow(count,2))+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var _a,_b,log=[],box={value:3},of=function(o){return log.push(o),o},count=2;count**=3,(_a=box)[_b=of(`value`)]=Math.pow(_a[_b],of(2)),console.log(count,box.value,512,4,Math.pow(of(2),of(5)),.5,(count**=2)+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var a,o,t=[],h={value:3},p=function(a){return t.push(a),a},v=2;v**=3,(a=h)[o=p(`value`)]=Math.pow(a[o],p(2)),console.log(v,h.value,512,4,Math.pow(p(2),p(5)),.5,(v**=2)+1,t.join());
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var _a,_b,log=[],box={value:3},of=function(x){return log.push(x),x},count=2;count=Math.pow(count,3),(_a=box)[_b=of("value")]=Math.pow(_a[_b],of(2)),console.log(count,box.value,Math.pow(2,Math.pow(3,2)),Math.pow(-2,2),Math.pow(of(2),of(5)),Math.pow(2,-1),(count=Math.pow(count,2))+1,log.join());
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/exponentiation.js compiled by TypeScript 5.9.3, target es5.
var _a, _b;
var log = [];
var box = { value: 3 };
var of = function (x) { log.push(x); return x; };
var count = 2;
count = Math.pow(count, 3);
(_a = box)[_b = of("value")] = Math.pow(_a[_b], of(2));
console.log(count, box.value, Math.pow(2, Math.pow(3, 2)), Math.pow((-2), 2), Math.pow(of(2), of(5)), Math.pow(2, -1), (count = Math.pow(count, 2)) + 1, log.join());

```

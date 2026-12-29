## tokenizes: tokens

```
comment[0,75|2,75|0,2]// var[76,79] name[80,85] ;[85,86] var[87,90] name[91,94] =[95,96] [[97,98] ][98,99] ;[99,100] var[101,104] name[105,108] =[109,110] {[111,112] name[117,122] :[122,123] num[124,125] }[126,127] ;[127,128] var[129,132] name[133,135] =[136,137] function[138,146] name[147,149] ([149,150] name[150,151] )[151,152] {[153,154] name[159,162] .[162,163] name[163,167] ([167,168] name[168,169] )[169,170] ;[170,171] return[176,182] name[183,184] ;[184,185] }[186,187] ;[187,188] var[189,192] name[193,198] =[199,200] num[201,202] ;[202,203] name[204,209] =[210,211] name[212,216] .[216,217] name[217,220] ([220,221] name[221,226] ,[226,227] num[228,229] )[229,230] ;[230,231] name[232,237] =[238,239] name[240,242] ([242,243] string[243,250|244,249]="value" )[250,251] ,[251,252] name[253,256] [[256,257] name[257,262] ][262,263] =[264,265] name[266,270] .[270,271] name[271,274] ([274,275] name[275,278] [[278,279] name[279,284] ][284,285] ,[285,286] name[287,289] ([289,290] num[290,291] )[291,292] )[292,293] ;[293,294] name[295,302] .[302,303] name[303,306] ([306,307] name[307,312] ,[312,313] name[314,317] .[317,318] name[318,323] ,[323,324] name[325,329] .[329,330] name[330,333] ([333,334] num[334,335] ,[335,336] name[337,341] .[341,342] name[342,345] ([345,346] num[346,347] ,[347,348] num[349,350] )[350,351] )[351,352] ,[352,353] name[354,358] .[358,359] name[359,362] ([362,363] +/-[363,364] num[364,365] ,[365,366] num[367,368] )[368,369] ,[369,370] name[371,375] .[375,376] name[376,379] ([379,380] name[380,382] ([382,383] num[383,384] )[384,385] ,[385,386] name[387,389] ([389,390] num[390,391] )[391,392] )[392,393] ,[393,394] name[395,399] .[399,400] name[400,403] ([403,404] num[404,405] ,[405,406] +/-[407,408] num[408,409] )[409,410] ,[410,411] ([412,413] name[413,418] =[419,420] name[421,425] .[425,426] name[426,429] ([429,430] name[430,435] ,[435,436] num[437,438] )[438,439] )[439,440] +/-[441,442] num[443,444] ,[444,445] name[446,449] .[449,450] name[450,454] ([454,455] )[455,456] )[456,457] ;[457,458] end=459
```

## parses: tree

```
Program[0,459] sourceType="module"
  body[0]: VariableDeclaration[76,86] kind="var"
    declarations: VariableDeclarator[80,85]
      id: Identifier[80,85] name="_prop"
  body[1]: VariableDeclaration[87,100] kind="var"
    declarations: VariableDeclarator[91,99]
      id: Identifier[91,94] name="log"
      init: ArrayExpression[97,99]
  body[2]: VariableDeclaration[101,128] kind="var"
    declarations: VariableDeclarator[105,127]
      id: Identifier[105,108] name="box"
      init: ObjectExpression[111,127]
        properties: Property[117,125] kind="init"
          key: Identifier[117,122] name="value"
          value: Literal[124,125] value=3 raw="3"
  body[3]: VariableDeclaration[129,188] kind="var"
    declarations: VariableDeclarator[133,187]
      id: Identifier[133,135] name="of"
      init: FunctionExpression[138,187]
        id: Identifier[147,149] name="of"
        params: Identifier[150,151] name="x"
        body: BlockStatement[153,187]
          body[0]: ExpressionStatement[159,171]
            expression: CallExpression[159,170]
              callee: MemberExpression[159,167]
                object: Identifier[159,162] name="log"
                property: Identifier[163,167] name="push"
              arguments: Identifier[168,169] name="x"
          body[1]: ReturnStatement[176,185]
            argument: Identifier[183,184] name="x"
  body[4]: VariableDeclaration[189,203] kind="var"
    declarations: VariableDeclarator[193,202]
      id: Identifier[193,198] name="count"
      init: Literal[201,202] value=2 raw="2"
  body[5]: ExpressionStatement[204,231]
    expression: AssignmentExpression[204,230] operator="="
      left: Identifier[204,209] name="count"
      right: CallExpression[212,230]
        callee: MemberExpression[212,220]
          object: Identifier[212,216] name="Math"
          property: Identifier[217,220] name="pow"
        arguments[0]: Identifier[221,226] name="count"
        arguments[1]: Literal[228,229] value=3 raw="3"
  body[6]: ExpressionStatement[232,294]
    expression: SequenceExpression[232,293]
      expressions[0]: AssignmentExpression[232,251] operator="="
        left: Identifier[232,237] name="_prop"
        right: CallExpression[240,251]
          callee: Identifier[240,242] name="of"
          arguments: Literal[243,250] value="value" raw="\"value\""
      expressions[1]: AssignmentExpression[253,293] operator="="
        left: MemberExpression[253,263] computed
          object: Identifier[253,256] name="box"
          property: Identifier[257,262] name="_prop"
        right: CallExpression[266,293]
          callee: MemberExpression[266,274]
            object: Identifier[266,270] name="Math"
            property: Identifier[271,274] name="pow"
          arguments[0]: MemberExpression[275,285] computed
            object: Identifier[275,278] name="box"
            property: Identifier[279,284] name="_prop"
          arguments[1]: CallExpression[287,292]
            callee: Identifier[287,289] name="of"
            arguments: Literal[290,291] value=2 raw="2"
  body[7]: ExpressionStatement[295,458]
    expression: CallExpression[295,457]
      callee: MemberExpression[295,306]
        object: Identifier[295,302] name="console"
        property: Identifier[303,306] name="log"
      arguments[0]: Identifier[307,312] name="count"
      arguments[1]: MemberExpression[314,323]
        object: Identifier[314,317] name="box"
        property: Identifier[318,323] name="value"
      arguments[2]: CallExpression[325,352]
        callee: MemberExpression[325,333]
          object: Identifier[325,329] name="Math"
          property: Identifier[330,333] name="pow"
        arguments[0]: Literal[334,335] value=2 raw="2"
        arguments[1]: CallExpression[337,351]
          callee: MemberExpression[337,345]
            object: Identifier[337,341] name="Math"
            property: Identifier[342,345] name="pow"
          arguments[0]: Literal[346,347] value=3 raw="3"
          arguments[1]: Literal[349,350] value=2 raw="2"
      arguments[3]: CallExpression[354,369]
        callee: MemberExpression[354,362]
          object: Identifier[354,358] name="Math"
          property: Identifier[359,362] name="pow"
        arguments[0]: UnaryExpression[363,365] prefix operator="-"
          argument: Literal[364,365] value=2 raw="2"
        arguments[1]: Literal[367,368] value=2 raw="2"
      arguments[4]: CallExpression[371,393]
        callee: MemberExpression[371,379]
          object: Identifier[371,375] name="Math"
          property: Identifier[376,379] name="pow"
        arguments[0]: CallExpression[380,385]
          callee: Identifier[380,382] name="of"
          arguments: Literal[383,384] value=2 raw="2"
        arguments[1]: CallExpression[387,392]
          callee: Identifier[387,389] name="of"
          arguments: Literal[390,391] value=5 raw="5"
      arguments[5]: CallExpression[395,410]
        callee: MemberExpression[395,403]
          object: Identifier[395,399] name="Math"
          property: Identifier[400,403] name="pow"
        arguments[0]: Literal[404,405] value=2 raw="2"
        arguments[1]: UnaryExpression[407,409] prefix operator="-"
          argument: Literal[408,409] value=1 raw="1"
      arguments[6]: BinaryExpression[412,444] operator="+"
        left: AssignmentExpression[413,439] operator="="
          left: Identifier[413,418] name="count"
          right: CallExpression[421,439]
            callee: MemberExpression[421,429]
              object: Identifier[421,425] name="Math"
              property: Identifier[426,429] name="pow"
            arguments[0]: Identifier[430,435] name="count"
            arguments[1]: Literal[437,438] value=2 raw="2"
        right: Literal[443,444] value=1 raw="1"
      arguments[7]: CallExpression[446,456]
        callee: MemberExpression[446,454]
          object: Identifier[446,449] name="log"
          property: Identifier[450,454] name="join"
```

## prints {"mode":"beautify"}: code

```
var _prop;
var log = [];
var box = {
  value: 3,
};
var of = function of(x) {
  log.push(x);
  return x;
};
var count = 2;
count = Math.pow(count, 3);
_prop = of("value"), box[_prop] = Math.pow(box[_prop], of(2));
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
var _prop;var log=[];var box={value:3};var of=function of(x){log.push(x);return x};var count=2;count=Math.pow(count,3);_prop=of("value"),box[_prop]=Math.pow(box[_prop],of(2));console.log(count,box.value,Math.pow(2,Math.pow(3,2)),Math.pow(-2,2),Math.pow(of(2),of(5)),Math.pow(2,-1),(count=Math.pow(count,2))+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var _prop,log=[],box={value:3},of=function(o){return log.push(o),o},count=2;count**=3,_prop=of(`value`),box[_prop]=Math.pow(box[_prop],of(2)),console.log(count,box.value,512,4,Math.pow(of(2),of(5)),.5,(count**=2)+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var a,o=[],t={value:3},h=function(a){return o.push(a),a},p=2;p**=3,a=h(`value`),t[a]=Math.pow(t[a],h(2)),console.log(p,t.value,512,4,Math.pow(h(2),h(5)),.5,(p**=2)+1,o.join());
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var _prop,log=[],box={value:3},of=function(x){return log.push(x),x},count=2;count=Math.pow(count,3),_prop=of("value"),box[_prop]=Math.pow(box[_prop],of(2)),console.log(count,box.value,Math.pow(2,Math.pow(3,2)),Math.pow(-2,2),Math.pow(of(2),of(5)),Math.pow(2,-1),(count=Math.pow(count,2))+1,log.join());
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/exponentiation.js compiled by swc 1.15.47, target es5.
var _prop;
var log = [];
var box = {
    value: 3
};
var of = function of(x) {
    log.push(x);
    return x;
};
var count = 2;
count = Math.pow(count, 3);
_prop = of("value"), box[_prop] = Math.pow(box[_prop], of(2));
console.log(count, box.value, Math.pow(2, Math.pow(3, 2)), Math.pow(-2, 2), Math.pow(of(2), of(5)), Math.pow(2, -1), (count = Math.pow(count, 2)) + 1, log.join());

```

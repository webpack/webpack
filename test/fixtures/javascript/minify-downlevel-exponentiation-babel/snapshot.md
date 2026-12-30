## tokenizes: tokens

```
comment[0,95|2,95|0,2]// var[96,99] name[100,103] ;[103,104] var[105,108] name[109,112] =[113,114] [[115,116] ][116,117] ;[117,118] var[119,122] name[123,126] =[127,128] {[129,130] name[133,138] :[138,139] num[140,141] }[142,143] ;[143,144] var[145,148] name[149,151] =[152,153] function[154,162] name[163,165] ([165,166] name[166,167] )[167,168] {[169,170] name[173,176] .[176,177] name[177,181] ([181,182] name[182,183] )[183,184] ;[184,185] return[188,194] name[195,196] ;[196,197] }[198,199] ;[199,200] var[201,204] name[205,210] =[211,212] num[213,214] ;[214,215] name[216,221] =[222,223] name[224,228] .[228,229] name[229,232] ([232,233] name[233,238] ,[238,239] num[240,241] )[241,242] ;[242,243] name[244,247] [[247,248] name[248,251] =[252,253] name[254,256] ([256,257] string[257,264|258,263]="value" )[264,265] ][265,266] =[267,268] name[269,273] .[273,274] name[274,277] ([277,278] name[278,281] [[281,282] name[282,285] ][285,286] ,[286,287] name[288,290] ([290,291] num[291,292] )[292,293] )[293,294] ;[294,295] name[296,303] .[303,304] name[304,307] ([307,308] name[308,313] ,[313,314] name[315,318] .[318,319] name[319,324] ,[324,325] name[326,330] .[330,331] name[331,334] ([334,335] num[335,336] ,[336,337] name[338,342] .[342,343] name[343,346] ([346,347] num[347,348] ,[348,349] num[350,351] )[351,352] )[352,353] ,[353,354] name[355,359] .[359,360] name[360,363] ([363,364] +/-[364,365] num[365,366] ,[366,367] num[368,369] )[369,370] ,[370,371] name[372,376] .[376,377] name[377,380] ([380,381] name[381,383] ([383,384] num[384,385] )[385,386] ,[386,387] name[388,390] ([390,391] num[391,392] )[392,393] )[393,394] ,[394,395] name[396,400] .[400,401] name[401,404] ([404,405] num[405,406] ,[406,407] +/-[408,409] num[409,410] )[410,411] ,[411,412] ([413,414] name[414,419] =[420,421] name[422,426] .[426,427] name[427,430] ([430,431] name[431,436] ,[436,437] num[438,439] )[439,440] )[440,441] +/-[442,443] num[444,445] ,[445,446] name[447,450] .[450,451] name[451,455] ([455,456] )[456,457] )[457,458] ;[458,459] end=459
```

## parses: tree

```
Program[0,459] sourceType="module"
  body[0]: VariableDeclaration[96,104] kind="var"
    declarations: VariableDeclarator[100,103]
      id: Identifier[100,103] name="_of"
  body[1]: VariableDeclaration[105,118] kind="var"
    declarations: VariableDeclarator[109,117]
      id: Identifier[109,112] name="log"
      init: ArrayExpression[115,117]
  body[2]: VariableDeclaration[119,144] kind="var"
    declarations: VariableDeclarator[123,143]
      id: Identifier[123,126] name="box"
      init: ObjectExpression[129,143]
        properties: Property[133,141] kind="init"
          key: Identifier[133,138] name="value"
          value: Literal[140,141] value=3 raw="3"
  body[3]: VariableDeclaration[145,200] kind="var"
    declarations: VariableDeclarator[149,199]
      id: Identifier[149,151] name="of"
      init: FunctionExpression[154,199]
        id: Identifier[163,165] name="of"
        params: Identifier[166,167] name="x"
        body: BlockStatement[169,199]
          body[0]: ExpressionStatement[173,185]
            expression: CallExpression[173,184]
              callee: MemberExpression[173,181]
                object: Identifier[173,176] name="log"
                property: Identifier[177,181] name="push"
              arguments: Identifier[182,183] name="x"
          body[1]: ReturnStatement[188,197]
            argument: Identifier[195,196] name="x"
  body[4]: VariableDeclaration[201,215] kind="var"
    declarations: VariableDeclarator[205,214]
      id: Identifier[205,210] name="count"
      init: Literal[213,214] value=2 raw="2"
  body[5]: ExpressionStatement[216,243]
    expression: AssignmentExpression[216,242] operator="="
      left: Identifier[216,221] name="count"
      right: CallExpression[224,242]
        callee: MemberExpression[224,232]
          object: Identifier[224,228] name="Math"
          property: Identifier[229,232] name="pow"
        arguments[0]: Identifier[233,238] name="count"
        arguments[1]: Literal[240,241] value=3 raw="3"
  body[6]: ExpressionStatement[244,295]
    expression: AssignmentExpression[244,294] operator="="
      left: MemberExpression[244,266] computed
        object: Identifier[244,247] name="box"
        property: AssignmentExpression[248,265] operator="="
          left: Identifier[248,251] name="_of"
          right: CallExpression[254,265]
            callee: Identifier[254,256] name="of"
            arguments: Literal[257,264] value="value" raw="\"value\""
      right: CallExpression[269,294]
        callee: MemberExpression[269,277]
          object: Identifier[269,273] name="Math"
          property: Identifier[274,277] name="pow"
        arguments[0]: MemberExpression[278,286] computed
          object: Identifier[278,281] name="box"
          property: Identifier[282,285] name="_of"
        arguments[1]: CallExpression[288,293]
          callee: Identifier[288,290] name="of"
          arguments: Literal[291,292] value=2 raw="2"
  body[7]: ExpressionStatement[296,459]
    expression: CallExpression[296,458]
      callee: MemberExpression[296,307]
        object: Identifier[296,303] name="console"
        property: Identifier[304,307] name="log"
      arguments[0]: Identifier[308,313] name="count"
      arguments[1]: MemberExpression[315,324]
        object: Identifier[315,318] name="box"
        property: Identifier[319,324] name="value"
      arguments[2]: CallExpression[326,353]
        callee: MemberExpression[326,334]
          object: Identifier[326,330] name="Math"
          property: Identifier[331,334] name="pow"
        arguments[0]: Literal[335,336] value=2 raw="2"
        arguments[1]: CallExpression[338,352]
          callee: MemberExpression[338,346]
            object: Identifier[338,342] name="Math"
            property: Identifier[343,346] name="pow"
          arguments[0]: Literal[347,348] value=3 raw="3"
          arguments[1]: Literal[350,351] value=2 raw="2"
      arguments[3]: CallExpression[355,370]
        callee: MemberExpression[355,363]
          object: Identifier[355,359] name="Math"
          property: Identifier[360,363] name="pow"
        arguments[0]: UnaryExpression[364,366] prefix operator="-"
          argument: Literal[365,366] value=2 raw="2"
        arguments[1]: Literal[368,369] value=2 raw="2"
      arguments[4]: CallExpression[372,394]
        callee: MemberExpression[372,380]
          object: Identifier[372,376] name="Math"
          property: Identifier[377,380] name="pow"
        arguments[0]: CallExpression[381,386]
          callee: Identifier[381,383] name="of"
          arguments: Literal[384,385] value=2 raw="2"
        arguments[1]: CallExpression[388,393]
          callee: Identifier[388,390] name="of"
          arguments: Literal[391,392] value=5 raw="5"
      arguments[5]: CallExpression[396,411]
        callee: MemberExpression[396,404]
          object: Identifier[396,400] name="Math"
          property: Identifier[401,404] name="pow"
        arguments[0]: Literal[405,406] value=2 raw="2"
        arguments[1]: UnaryExpression[408,410] prefix operator="-"
          argument: Literal[409,410] value=1 raw="1"
      arguments[6]: BinaryExpression[413,445] operator="+"
        left: AssignmentExpression[414,440] operator="="
          left: Identifier[414,419] name="count"
          right: CallExpression[422,440]
            callee: MemberExpression[422,430]
              object: Identifier[422,426] name="Math"
              property: Identifier[427,430] name="pow"
            arguments[0]: Identifier[431,436] name="count"
            arguments[1]: Literal[438,439] value=2 raw="2"
        right: Literal[444,445] value=1 raw="1"
      arguments[7]: CallExpression[447,457]
        callee: MemberExpression[447,455]
          object: Identifier[447,450] name="log"
          property: Identifier[451,455] name="join"
```

## prints {"mode":"beautify"}: code

```
var _of;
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
box[_of = of("value")] = Math.pow(box[_of], of(2));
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
var _of;var log=[];var box={value:3};var of=function of(x){log.push(x);return x};var count=2;count=Math.pow(count,3);box[_of=of("value")]=Math.pow(box[_of],of(2));console.log(count,box.value,Math.pow(2,Math.pow(3,2)),Math.pow(-2,2),Math.pow(of(2),of(5)),Math.pow(2,-1),(count=Math.pow(count,2))+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var _of,log=[],box={value:3},of=function(o){return log.push(o),o},count=2;count**=3,box[_of=of(`value`)]=Math.pow(box[_of],of(2)),console.log(count,box.value,512,4,Math.pow(of(2),of(5)),.5,(count**=2)+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var a,o=[],t={value:3},h=function(a){return o.push(a),a},p=2;p**=3,t[a=h(`value`)]=Math.pow(t[a],h(2)),console.log(p,t.value,512,4,Math.pow(h(2),h(5)),.5,(p**=2)+1,o.join());
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var _of,log=[],box={value:3},of=function(x){return log.push(x),x},count=2;count=Math.pow(count,3),box[_of=of("value")]=Math.pow(box[_of],of(2)),console.log(count,box.value,Math.pow(2,Math.pow(3,2)),Math.pow(-2,2),Math.pow(of(2),of(5)),Math.pow(2,-1),(count=Math.pow(count,2))+1,log.join());
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/exponentiation.js compiled by Babel 7.29.21, preset-env 7.29.20 for ie 11.
var _of;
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
box[_of = of("value")] = Math.pow(box[_of], of(2));
console.log(count, box.value, Math.pow(2, Math.pow(3, 2)), Math.pow(-2, 2), Math.pow(of(2), of(5)), Math.pow(2, -1), (count = Math.pow(count, 2)) + 1, log.join());
```

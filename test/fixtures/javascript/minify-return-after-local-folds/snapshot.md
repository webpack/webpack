## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] function[13,21] ([22,23] name[23,28] )[28,29] {[30,31] name[33,38] =[39,40] num[41,44] ;[44,45] return[47,53] name[54,59] +/-[60,61] num[62,63] ;[63,64] }[65,66] )[66,67] ([67,68] num[68,69] )[69,70] )[70,71] ;[71,72] name[73,80] .[80,81] name[81,84] ([84,85] ([85,86] function[86,94] ([95,96] name[96,101] )[101,102] {[103,104] name[106,111] =[112,113] [[114,115] name[115,122] .[122,123] name[123,126] ([126,127] string[127,133|128,132]="kept" )[133,134] ][134,135] ;[135,136] return[138,144] name[145,150] =[151,152] num[153,154] ;[154,155] }[156,157] )[157,158] ([158,159] num[159,160] )[160,161] )[161,162] ;[162,163] name[164,171] .[171,172] name[172,175] ([175,176] ([176,177] function[177,185] ([186,187] name[187,192] )[192,193] {[194,195] const[197,202] name[203,207] =[208,209] ([210,211] )[211,212] =>[213,215] name[216,221] ;[221,222] name[224,229] =[230,231] num[232,233] ;[233,234] return[236,242] name[243,247] ([247,248] )[248,249] ;[249,250] }[251,252] )[252,253] ([253,254] num[254,255] )[255,256] )[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] ([271,272] function[272,280] ([281,282] name[282,287] )[287,288] {[289,290] return[292,298] name[299,304] =[305,306] name[307,314] .[314,315] name[315,318] ([318,319] name[319,324] )[324,325] ;[325,326] }[327,328] )[328,329] ([329,330] num[330,331] )[331,332] )[332,333] ;[333,334] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: ExpressionStatement[0,72]
    expression: CallExpression[0,71]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,70]
        callee: FunctionExpression[13,66]
          params: Identifier[23,28] name="input"
          body: BlockStatement[30,66]
            body[0]: ExpressionStatement[33,45]
              expression: AssignmentExpression[33,44] operator="="
                left: Identifier[33,38] name="input"
                right: Literal[41,44] value=100 raw="100"
            body[1]: ReturnStatement[47,64]
              argument: BinaryExpression[54,63] operator="+"
                left: Identifier[54,59] name="input"
                right: Literal[62,63] value=3 raw="3"
        arguments: Literal[68,69] value=1 raw="1"
  body[1]: ExpressionStatement[73,163]
    expression: CallExpression[73,162]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments: CallExpression[85,161]
        callee: FunctionExpression[86,157]
          params: Identifier[96,101] name="input"
          body: BlockStatement[103,157]
            body[0]: ExpressionStatement[106,136]
              expression: AssignmentExpression[106,135] operator="="
                left: Identifier[106,111] name="input"
                right: ArrayExpression[114,135]
                  elements: CallExpression[115,134]
                    callee: MemberExpression[115,126]
                      object: Identifier[115,122] name="console"
                      property: Identifier[123,126] name="log"
                    arguments: Literal[127,133] value="kept" raw="\"kept\""
            body[1]: ReturnStatement[138,155]
              argument: AssignmentExpression[145,154] operator="="
                left: Identifier[145,150] name="input"
                right: Literal[153,154] value=5 raw="5"
        arguments: Literal[159,160] value=0 raw="0"
  body[2]: ExpressionStatement[164,258]
    expression: CallExpression[164,257]
      callee: MemberExpression[164,175]
        object: Identifier[164,171] name="console"
        property: Identifier[172,175] name="log"
      arguments: CallExpression[176,256]
        callee: FunctionExpression[177,252]
          params: Identifier[187,192] name="input"
          body: BlockStatement[194,252]
            body[0]: VariableDeclaration[197,222] kind="const"
              declarations: VariableDeclarator[203,221]
                id: Identifier[203,207] name="read"
                init: ArrowFunctionExpression[210,221] expression
                  body: Identifier[216,221] name="input"
            body[1]: ExpressionStatement[224,234]
              expression: AssignmentExpression[224,233] operator="="
                left: Identifier[224,229] name="input"
                right: Literal[232,233] value=8 raw="8"
            body[2]: ReturnStatement[236,250]
              argument: CallExpression[243,249]
                callee: Identifier[243,247] name="read"
        arguments: Literal[254,255] value=1 raw="1"
  body[3]: ExpressionStatement[259,334]
    expression: CallExpression[259,333]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: CallExpression[271,332]
        callee: FunctionExpression[272,328]
          params: Identifier[282,287] name="input"
          body: BlockStatement[289,328]
            body: ReturnStatement[292,326]
              argument: AssignmentExpression[299,325] operator="="
                left: Identifier[299,304] name="input"
                right: CallExpression[307,325]
                  callee: MemberExpression[307,318]
                    object: Identifier[307,314] name="console"
                    property: Identifier[315,318] name="log"
                  arguments: Identifier[319,324] name="input"
        arguments: Literal[330,331] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (input) {
    input = 100;
    return input + 3;
  }(1)
);
console.log(
  function (input) {
    input = [console.log("kept")];
    return input = 5;
  }(0)
);
console.log(
  function (input) {
    const read = () => input;
    input = 8;
    return read();
  }(1)
);
console.log(
  function (input) {
    return input = console.log(input);
  }(7)
);
```

## prints {"mode":"minify"}: code

```
console.log(function(input){input=100;return input+3}(1));console.log(function(input){input=[console.log("kept")];return input=5}(0));console.log(function(input){const read=()=>input;input=8;return read()}(1));console.log(function(input){return input=console.log(input)}(7));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(103),console.log((console.log("kept"),5)),console.log(8),console.log(console.log(7));
```

## prints {"mode":"copy"}: code

```
console.log((function (input) {
	input = 100;
	return input + 3;
})(1));
console.log((function (input) {
	input = [console.log("kept")];
	return input = 5;
})(0));
console.log((function (input) {
	const read = () => input;
	input = 8;
	return read();
})(1));
console.log((function (input) {
	return input = console.log(input);
})(7));

```

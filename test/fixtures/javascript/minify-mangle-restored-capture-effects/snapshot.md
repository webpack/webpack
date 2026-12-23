## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[25,31] function[32,40] ([40,41] name[41,46] )[46,47] {[48,49] if[54,56] ([57,58] false[58,63] )[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,82] )[82,83] ;[83,84] var[89,92] name[93,99] =[100,101] name[102,109] .[109,110] name[110,113] ([113,114] name[114,119] )[119,120] ;[120,121] return[126,132] name[133,138] ;[138,139] }[142,143] ;[143,144] }[145,146] var[147,150] name[151,156] =[157,158] name[159,163] ([163,164] string[164,171|165,170]="first" )[171,172] ;[172,173] var[174,177] name[178,184] =[185,186] name[187,191] ([191,192] string[192,200|193,199]="second" )[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,220] ([220,221] string[221,224|222,223]="L" )[224,225] ,[225,226] name[227,232] ([232,233] string[233,236|234,235]="R" )[236,237] ,[237,238] name[239,245] ([245,246] string[246,249|247,248]="S" )[249,250] )[250,251] ;[251,252] function[253,261] name[262,268] ([268,269] name[269,274] )[274,275] {[276,277] var[280,283] name[284,288] =[289,290] function[291,299] ([299,300] name[300,305] )[305,306] {[307,308] if[313,315] ([316,317] false[317,322] )[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[336,341] )[341,342] ;[342,343] name[348,355] .[355,356] name[356,359] ([359,360] name[360,365] )[365,366] ;[366,367] return[372,378] name[379,384] ;[384,385] }[388,389] ;[389,390] return[393,399] [[400,401] name[401,405] ,[405,406] name[407,411] ][411,412] ;[412,413] }[414,415] var[416,419] name[420,424] =[425,426] name[427,433] ([433,434] string[434,444|435,443]="retained" )[444,445] ;[445,446] name[447,454] .[454,455] name[455,458] ([458,459] name[459,463] [[463,464] num[464,465] ][465,466] ([466,467] string[467,470|468,469]="A" )[470,471] ,[471,472] name[473,477] [[477,478] num[478,479] ][479,480] ([480,481] string[481,484|482,483]="B" )[484,485] )[485,486] ;[486,487] end=488
```

## parses: tree

```
Program[0,488] sourceType="module"
  body[0]: FunctionDeclaration[0,146]
    id: Identifier[9,13] name="make"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,146]
      body: ReturnStatement[25,144]
        argument: FunctionExpression[32,143]
          params: Identifier[41,46] name="other"
          body: BlockStatement[48,143]
            body[0]: IfStatement[54,84]
              test: Literal[58,63] value=false raw="false"
              consequent: ExpressionStatement[65,84]
                expression: CallExpression[65,83]
                  callee: MemberExpression[65,76]
                    object: Identifier[65,72] name="console"
                    property: Identifier[73,76] name="log"
                  arguments: Identifier[77,82] name="value"
            body[1]: VariableDeclaration[89,121] kind="var"
              declarations: VariableDeclarator[93,120]
                id: Identifier[93,99] name="unused"
                init: CallExpression[102,120]
                  callee: MemberExpression[102,113]
                    object: Identifier[102,109] name="console"
                    property: Identifier[110,113] name="log"
                  arguments: Identifier[114,119] name="value"
            body[2]: ReturnStatement[126,139]
              argument: Identifier[133,138] name="other"
  body[1]: VariableDeclaration[147,173] kind="var"
    declarations: VariableDeclarator[151,172]
      id: Identifier[151,156] name="first"
      init: CallExpression[159,172]
        callee: Identifier[159,163] name="make"
        arguments: Literal[164,171] value="first" raw="'first'"
  body[2]: VariableDeclaration[174,202] kind="var"
    declarations: VariableDeclarator[178,201]
      id: Identifier[178,184] name="second"
      init: CallExpression[187,201]
        callee: Identifier[187,191] name="make"
        arguments: Literal[192,200] value="second" raw="'second'"
  body[3]: ExpressionStatement[203,252]
    expression: CallExpression[203,251]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments[0]: CallExpression[215,225]
        callee: Identifier[215,220] name="first"
        arguments: Literal[221,224] value="L" raw="'L'"
      arguments[1]: CallExpression[227,237]
        callee: Identifier[227,232] name="first"
        arguments: Literal[233,236] value="R" raw="'R'"
      arguments[2]: CallExpression[239,250]
        callee: Identifier[239,245] name="second"
        arguments: Literal[246,249] value="S" raw="'S'"
  body[4]: FunctionDeclaration[253,415]
    id: Identifier[262,268] name="cached"
    params: Identifier[269,274] name="value"
    body: BlockStatement[276,415]
      body[0]: VariableDeclaration[280,390] kind="var"
        declarations: VariableDeclarator[284,389]
          id: Identifier[284,288] name="body"
          init: FunctionExpression[291,389]
            params: Identifier[300,305] name="other"
            body: BlockStatement[307,389]
              body[0]: IfStatement[313,343]
                test: Literal[317,322] value=false raw="false"
                consequent: ExpressionStatement[324,343]
                  expression: CallExpression[324,342]
                    callee: MemberExpression[324,335]
                      object: Identifier[324,331] name="console"
                      property: Identifier[332,335] name="log"
                    arguments: Identifier[336,341] name="value"
              body[1]: ExpressionStatement[348,367]
                expression: CallExpression[348,366]
                  callee: MemberExpression[348,359]
                    object: Identifier[348,355] name="console"
                    property: Identifier[356,359] name="log"
                  arguments: Identifier[360,365] name="value"
              body[2]: ReturnStatement[372,385]
                argument: Identifier[379,384] name="other"
      body[1]: ReturnStatement[393,413]
        argument: ArrayExpression[400,412]
          elements[0]: Identifier[401,405] name="body"
          elements[1]: Identifier[407,411] name="body"
  body[5]: VariableDeclaration[416,446] kind="var"
    declarations: VariableDeclarator[420,445]
      id: Identifier[420,424] name="pair"
      init: CallExpression[427,445]
        callee: Identifier[427,433] name="cached"
        arguments: Literal[434,444] value="retained" raw="'retained'"
  body[6]: ExpressionStatement[447,487]
    expression: CallExpression[447,486]
      callee: MemberExpression[447,458]
        object: Identifier[447,454] name="console"
        property: Identifier[455,458] name="log"
      arguments[0]: CallExpression[459,471]
        callee: MemberExpression[459,466] computed
          object: Identifier[459,463] name="pair"
          property: Literal[464,465] value=0 raw="0"
        arguments: Literal[467,470] value="A" raw="'A'"
      arguments[1]: CallExpression[473,485]
        callee: MemberExpression[473,480] computed
          object: Identifier[473,477] name="pair"
          property: Literal[478,479] value=1 raw="1"
        arguments: Literal[481,484] value="B" raw="'B'"
```

## prints {"mode":"beautify"}: code

```
function make(value) {
  return function (other) {
    if (false) console.log(value);
    var unused = console.log(value);
    return other;
  };
}
var first = make("first");
var second = make("second");
console.log(first("L"), first("R"), second("S"));
function cached(value) {
  var body = function (other) {
    if (false) console.log(value);
    console.log(value);
    return other;
  };
  return [body, body];
}
var pair = cached("retained");
console.log(pair[0]("A"), pair[1]("B"));
```

## prints {"mode":"minify"}: code

```
function make(value){return function(other){if(false)console.log(value);var unused=console.log(value);return other}}var first=make("first");var second=make("second");console.log(first("L"),first("R"),second("S"));function cached(value){var body=function(other){if(false)console.log(value);console.log(value);return other};return[body,body]}var pair=cached("retained");console.log(pair[0]("A"),pair[1]("B"));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function make(o){return function(e){return console.log(o),e}}var first=make(`first`),second=make(`second`);console.log(first(`L`),first(`R`),second(`S`));function cached(o){var e=function(e){return console.log(o),e};return[e,e]}var pair=cached(`retained`);console.log(pair[0](`A`),pair[1](`B`));
```

## prints {"mode":"copy"}: code

```
function make(value) {
  return function(other) {
    if (false) console.log(value);
    var unused = console.log(value);
    return other;
  };
}
var first = make('first');
var second = make('second');
console.log(first('L'), first('R'), second('S'));
function cached(value) {
  var body = function(other) {
    if (false) console.log(value);
    console.log(value);
    return other;
  };
  return [body, body];
}
var pair = cached('retained');
console.log(pair[0]('A'), pair[1]('B'));

```

## prints {"mode":"minify","compress":true,"mangle":true,"ecma":2020}: code

```
function make(o){return function(e){return console.log(o),e}}var first=make(`first`),second=make(`second`);console.log(first(`L`),first(`R`),second(`S`));function cached(o){var e=function(e){return console.log(o),e};return[e,e]}var pair=cached(`retained`);console.log(pair[0](`A`),pair[1](`B`));
```

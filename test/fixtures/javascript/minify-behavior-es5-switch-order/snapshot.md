## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,30] ([30,31] name[31,36] )[36,37] {[38,39] name[40,46] .[46,47] name[47,51] ([51,52] name[52,57] )[57,58] ;[58,59] return[60,66] name[67,72] ;[72,73] }[74,75] for[76,79] ([80,81] var[81,84] name[85,90] =[91,92] num[93,94] ;[94,95] name[96,101] </>/<=/>=[102,103] num[104,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] switch[119,125] ([126,127] name[127,131] ([131,132] name[132,137] )[137,138] )[138,139] {[140,141] case[144,148] name[149,153] ([153,154] num[154,155] )[155,156] :[156,157] name[158,164] .[164,165] name[165,169] ([169,170] string[170,175|171,174]="one" )[175,176] ;[176,177] break[178,183] ;[183,184] default[187,194] :[194,195] name[196,202] .[202,203] name[203,207] ([207,208] string[208,217|209,216]="default" )[217,218] ;[218,219] case[222,226] name[227,231] ([231,232] num[232,233] )[233,234] :[234,235] name[236,242] .[242,243] name[243,247] ([247,248] string[248,253|249,252]="two" )[253,254] ;[254,255] break[256,261] ;[261,262] case[265,269] name[270,274] ([274,275] num[275,276] )[276,277] :[277,278] name[279,285] .[285,286] name[286,290] ([290,291] string[291,298|292,297]="three" )[298,299] ;[299,300] }[302,303] }[304,305] name[306,313] .[313,314] name[314,317] ([317,318] name[318,324] .[324,325] name[325,329] ([329,330] string[330,333|331,332]="|" )[333,334] )[334,335] ;[335,336] var[337,340] name[341,346] =[347,348] num[349,350] ;[350,351] name[352,357] :[357,358] for[359,362] ([363,364] var[364,367] name[368,373] =[374,375] num[376,377] ;[377,378] name[379,384] </>/<=/>=[385,386] num[387,388] ;[388,389] name[390,395] ++/--[395,397] )[397,398] {[399,400] switch[402,408] ([409,410] name[410,415] )[415,416] {[417,418] case[421,425] num[426,427] :[427,428] name[429,434] ++/--[434,436] ;[436,437] continue[438,446] name[447,452] ;[452,453] case[456,460] num[461,462] :[462,463] name[464,469] _=[470,472] num[473,474] ;[474,475] break[476,481] name[482,487] ;[487,488] }[490,491] }[492,493] name[494,501] .[501,502] name[502,505] ([505,506] name[506,511] ,[511,512] name[513,518] )[518,519] ;[519,520] end=521
```

## parses: tree

```
Program[0,521] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,75]
    id: Identifier[26,30] name="test"
    params: Identifier[31,36] name="value"
    body: BlockStatement[38,75]
      body[0]: ExpressionStatement[40,59]
        expression: CallExpression[40,58]
          callee: MemberExpression[40,51]
            object: Identifier[40,46] name="events"
            property: Identifier[47,51] name="push"
          arguments: Identifier[52,57] name="value"
      body[1]: ReturnStatement[60,73]
        argument: Identifier[67,72] name="value"
  body[2]: ForStatement[76,305]
    init: VariableDeclaration[81,94] kind="var"
      declarations: VariableDeclarator[85,94]
        id: Identifier[85,90] name="input"
        init: Literal[93,94] value=0 raw="0"
    test: BinaryExpression[96,105] operator="<"
      left: Identifier[96,101] name="input"
      right: Literal[104,105] value=4 raw="4"
    update: UpdateExpression[107,114] operator="++"
      argument: Identifier[107,112] name="input"
    body: BlockStatement[116,305]
      body: SwitchStatement[119,303]
        discriminant: CallExpression[127,138]
          callee: Identifier[127,131] name="test"
          arguments: Identifier[132,137] name="input"
        cases[0]: SwitchCase[144,184]
          test: CallExpression[149,156]
            callee: Identifier[149,153] name="test"
            arguments: Literal[154,155] value=1 raw="1"
          consequent[0]: ExpressionStatement[158,177]
            expression: CallExpression[158,176]
              callee: MemberExpression[158,169]
                object: Identifier[158,164] name="events"
                property: Identifier[165,169] name="push"
              arguments: Literal[170,175] value="one" raw="\"one\""
          consequent[1]: BreakStatement[178,184]
        cases[1]: SwitchCase[187,219]
          consequent: ExpressionStatement[196,219]
            expression: CallExpression[196,218]
              callee: MemberExpression[196,207]
                object: Identifier[196,202] name="events"
                property: Identifier[203,207] name="push"
              arguments: Literal[208,217] value="default" raw="\"default\""
        cases[2]: SwitchCase[222,262]
          test: CallExpression[227,234]
            callee: Identifier[227,231] name="test"
            arguments: Literal[232,233] value=2 raw="2"
          consequent[0]: ExpressionStatement[236,255]
            expression: CallExpression[236,254]
              callee: MemberExpression[236,247]
                object: Identifier[236,242] name="events"
                property: Identifier[243,247] name="push"
              arguments: Literal[248,253] value="two" raw="\"two\""
          consequent[1]: BreakStatement[256,262]
        cases[3]: SwitchCase[265,300]
          test: CallExpression[270,277]
            callee: Identifier[270,274] name="test"
            arguments: Literal[275,276] value=3 raw="3"
          consequent: ExpressionStatement[279,300]
            expression: CallExpression[279,299]
              callee: MemberExpression[279,290]
                object: Identifier[279,285] name="events"
                property: Identifier[286,290] name="push"
              arguments: Literal[291,298] value="three" raw="\"three\""
  body[3]: ExpressionStatement[306,336]
    expression: CallExpression[306,335]
      callee: MemberExpression[306,317]
        object: Identifier[306,313] name="console"
        property: Identifier[314,317] name="log"
      arguments: CallExpression[318,334]
        callee: MemberExpression[318,329]
          object: Identifier[318,324] name="events"
          property: Identifier[325,329] name="join"
        arguments: Literal[330,333] value="|" raw="\"|\""
  body[4]: VariableDeclaration[337,351] kind="var"
    declarations: VariableDeclarator[341,350]
      id: Identifier[341,346] name="value"
      init: Literal[349,350] value=0 raw="0"
  body[5]: LabeledStatement[352,493]
    label: Identifier[352,357] name="outer"
    body: ForStatement[359,493]
      init: VariableDeclaration[364,377] kind="var"
        declarations: VariableDeclarator[368,377]
          id: Identifier[368,373] name="index"
          init: Literal[376,377] value=0 raw="0"
      test: BinaryExpression[379,388] operator="<"
        left: Identifier[379,384] name="index"
        right: Literal[387,388] value=3 raw="3"
      update: UpdateExpression[390,397] operator="++"
        argument: Identifier[390,395] name="index"
      body: BlockStatement[399,493]
        body: SwitchStatement[402,491]
          discriminant: Identifier[410,415] name="index"
          cases[0]: SwitchCase[421,453]
            test: Literal[426,427] value=0 raw="0"
            consequent[0]: ExpressionStatement[429,437]
              expression: UpdateExpression[429,436] operator="++"
                argument: Identifier[429,434] name="value"
            consequent[1]: ContinueStatement[438,453]
              label: Identifier[447,452] name="outer"
          cases[1]: SwitchCase[456,488]
            test: Literal[461,462] value=1 raw="1"
            consequent[0]: ExpressionStatement[464,475]
              expression: AssignmentExpression[464,474] operator="+="
                left: Identifier[464,469] name="value"
                right: Literal[473,474] value=2 raw="2"
            consequent[1]: BreakStatement[476,488]
              label: Identifier[482,487] name="outer"
  body[6]: ExpressionStatement[494,520]
    expression: CallExpression[494,519]
      callee: MemberExpression[494,505]
        object: Identifier[494,501] name="console"
        property: Identifier[502,505] name="log"
      arguments[0]: Identifier[506,511] name="value"
      arguments[1]: Identifier[513,518] name="index"
```

## prints {"mode":"beautify"}: code

```
var events = [];
function test(value) {
  events.push(value);
  return value;
}
for (var input = 0; input < 4; input++) {
  switch (test(input)) {
    case test(1):
      events.push("one");
      break;
    default:
      events.push("default");
    case test(2):
      events.push("two");
      break;
    case test(3):
      events.push("three");
  }
}
console.log(events.join("|"));
var value = 0;
outer: for (var index = 0; index < 3; index++) {
  switch (index) {
    case 0:
      value++;
      continue outer;
    case 1:
      value += 2;
      break outer;
  }
}
console.log(value, index);
```

## prints {"mode":"minify"}: code

```
var events=[];function test(value){events.push(value);return value}for(var input=0;input<4;input++){switch(test(input)){case test(1):events.push("one");break;default:events.push("default");case test(2):events.push("two");break;case test(3):events.push("three")}}console.log(events.join("|"));var value=0;outer:for(var index=0;index<3;index++){switch(index){case 0:value++;continue outer;case 1:value+=2;break outer}}console.log(value,index);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var events=[];function test(value){events.push(value);return value}for(var input=0;input<4;input++){switch(test(input)){case test(1):events.push("one");break;default:events.push("default");case test(2):events.push("two");break;case test(3):events.push("three")}}console.log(events.join("|"));var value=0;outer:for(var index=0;index<3;index++){switch(index){case 0:value++;continue outer;case 1:value+=2;break outer}}console.log(value,index);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var events=[];function test(value){return events.push(value),value}for(var input=0;input<4;input++)switch(test(input)){case test(1):events.push("one");break;default:events.push("default");case test(2):events.push("two");break;case test(3):events.push("three")}console.log(events.join("|"));var value=0;outer:for(var index=0;index<3;index++)switch(index){case 0:value++;continue;case 1:value+=2;break outer}console.log(value,index);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var e=[];function t(t){return e.push(t),t}for(var s=0;s<4;s++)switch(t(s)){case t(1):e.push("one");break;default:e.push("default");case t(2):e.push("two");break;case t(3):e.push("three")}console.log(e.join("|"));var n=0;e:for(var u=0;u<3;u++)switch(u){case 0:n++;continue;case 1:n+=2;break e}console.log(n,u);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var events=[];function test(value){return events.push(value),value}for(var input=0;input<4;input++)switch(test(input)){case test(1):events.push("one");break;default:events.push("default");case test(2):events.push("two");break;case test(3):events.push("three")}console.log(events.join("|"));var value=0;outer:for(var index=0;index<3;index++)switch(index){case 0:value++;continue;case 1:value+=2;break outer}console.log(value,index);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var events=[]
function test(e){events.push(e)
return e}for(var input=0;input<4;input++)switch(test(input)){case test(1):events.push("one")
break
default:events.push("default")
case test(2):events.push("two")
break
case test(3):events.push("three")}console.log(events.join("|"))
var value=0
e:for(var index=0;index<3;index++)switch(index){case 0:value++
continue
case 1:value+=2
break e}console.log(value,index)

```

## prints {"mode":"copy"}: code

```
var events = [];
function test(value) { events.push(value); return value; }
for (var input = 0; input < 4; input++) {
	switch (test(input)) {
		case test(1): events.push("one"); break;
		default: events.push("default");
		case test(2): events.push("two"); break;
		case test(3): events.push("three");
	}
}
console.log(events.join("|"));
var value = 0;
outer: for (var index = 0; index < 3; index++) {
	switch (index) {
		case 0: value++; continue outer;
		case 1: value += 2; break outer;
	}
}
console.log(value, index);

```

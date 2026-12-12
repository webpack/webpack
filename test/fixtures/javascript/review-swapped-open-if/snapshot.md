## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,24] ,[24,25] name[26,30] )[30,31] {[32,33] if[35,37] ([38,39] !/~[39,40] name[40,44] )[44,45] {[46,47] while[50,55] ([56,57] name[57,61] .[61,62] name[62,67] ++/--[67,69] )[69,70] name[71,78] .[78,79] name[79,82] ([82,83] string[83,90|84,89]="first" )[90,91] ;[91,92] while[95,100] ([101,102] name[102,106] .[106,107] name[107,113] ++/--[113,115] )[115,116] name[117,124] .[124,125] name[125,128] ([128,129] string[129,137|130,136]="second" )[137,138] ;[138,139] }[141,142] else[143,147] {[148,149] if[152,154] ([155,156] name[156,161] )[161,162] while[163,168] ([169,170] name[170,174] .[174,175] name[175,180] ++/--[180,182] )[182,183] name[184,191] .[191,192] name[192,195] ([195,196] string[196,203|197,202]="third" )[203,204] ;[204,205] }[207,208] }[209,210] name[211,214] ([214,215] true[215,219] ,[219,220] false[221,226] ,[226,227] {[228,229] name[230,235] :[235,236] num[237,238] ,[238,239] name[240,246] :[246,247] num[248,249] ,[249,250] name[251,256] :[256,257] num[258,259] }[260,261] )[261,262] ;[262,263] name[264,267] ([267,268] true[268,272] ,[272,273] true[274,278] ,[278,279] {[280,281] name[282,287] :[287,288] num[289,290] ,[290,291] name[292,298] :[298,299] num[300,301] ,[301,302] name[303,308] :[308,309] num[310,311] }[312,313] )[313,314] ;[314,315] name[316,319] ([319,320] false[320,325] ,[325,326] false[327,332] ,[332,333] {[334,335] name[336,341] :[341,342] num[343,344] ,[344,345] name[346,352] :[352,353] num[354,355] ,[355,356] name[357,362] :[362,363] num[364,365] }[366,367] )[367,368] ;[368,369] name[370,373] ([373,374] false[374,379] ,[379,380] true[381,385] ,[385,386] {[387,388] name[389,394] :[394,395] num[396,397] ,[397,398] name[399,405] :[405,406] num[407,408] ,[408,409] name[410,415] :[415,416] num[417,418] }[419,420] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: FunctionDeclaration[0,210]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,17] name="test"
    params[1]: Identifier[19,24] name="inner"
    params[2]: Identifier[26,30] name="item"
    body: BlockStatement[32,210]
      body: IfStatement[35,208]
        test: UnaryExpression[39,44] prefix operator="!"
          argument: Identifier[40,44] name="test"
        consequent: BlockStatement[46,142]
          body[0]: WhileStatement[50,92]
            test: UpdateExpression[57,69] operator="--"
              argument: MemberExpression[57,67]
                object: Identifier[57,61] name="item"
                property: Identifier[62,67] name="first"
            body: ExpressionStatement[71,92]
              expression: CallExpression[71,91]
                callee: MemberExpression[71,82]
                  object: Identifier[71,78] name="console"
                  property: Identifier[79,82] name="log"
                arguments: Literal[83,90] value="first" raw="\"first\""
          body[1]: WhileStatement[95,139]
            test: UpdateExpression[102,115] operator="--"
              argument: MemberExpression[102,113]
                object: Identifier[102,106] name="item"
                property: Identifier[107,113] name="second"
            body: ExpressionStatement[117,139]
              expression: CallExpression[117,138]
                callee: MemberExpression[117,128]
                  object: Identifier[117,124] name="console"
                  property: Identifier[125,128] name="log"
                arguments: Literal[129,137] value="second" raw="\"second\""
        alternate: BlockStatement[148,208]
          body: IfStatement[152,205]
            test: Identifier[156,161] name="inner"
            consequent: WhileStatement[163,205]
              test: UpdateExpression[170,182] operator="--"
                argument: MemberExpression[170,180]
                  object: Identifier[170,174] name="item"
                  property: Identifier[175,180] name="third"
              body: ExpressionStatement[184,205]
                expression: CallExpression[184,204]
                  callee: MemberExpression[184,195]
                    object: Identifier[184,191] name="console"
                    property: Identifier[192,195] name="log"
                  arguments: Literal[196,203] value="third" raw="\"third\""
  body[1]: ExpressionStatement[211,263]
    expression: CallExpression[211,262]
      callee: Identifier[211,214] name="run"
      arguments[0]: Literal[215,219] value=true raw="true"
      arguments[1]: Literal[221,226] value=false raw="false"
      arguments[2]: ObjectExpression[228,261]
        properties[0]: Property[230,238] kind="init"
          key: Identifier[230,235] name="first"
          value: Literal[237,238] value=1 raw="1"
        properties[1]: Property[240,249] kind="init"
          key: Identifier[240,246] name="second"
          value: Literal[248,249] value=1 raw="1"
        properties[2]: Property[251,259] kind="init"
          key: Identifier[251,256] name="third"
          value: Literal[258,259] value=1 raw="1"
  body[2]: ExpressionStatement[264,315]
    expression: CallExpression[264,314]
      callee: Identifier[264,267] name="run"
      arguments[0]: Literal[268,272] value=true raw="true"
      arguments[1]: Literal[274,278] value=true raw="true"
      arguments[2]: ObjectExpression[280,313]
        properties[0]: Property[282,290] kind="init"
          key: Identifier[282,287] name="first"
          value: Literal[289,290] value=1 raw="1"
        properties[1]: Property[292,301] kind="init"
          key: Identifier[292,298] name="second"
          value: Literal[300,301] value=1 raw="1"
        properties[2]: Property[303,311] kind="init"
          key: Identifier[303,308] name="third"
          value: Literal[310,311] value=1 raw="1"
  body[3]: ExpressionStatement[316,369]
    expression: CallExpression[316,368]
      callee: Identifier[316,319] name="run"
      arguments[0]: Literal[320,325] value=false raw="false"
      arguments[1]: Literal[327,332] value=false raw="false"
      arguments[2]: ObjectExpression[334,367]
        properties[0]: Property[336,344] kind="init"
          key: Identifier[336,341] name="first"
          value: Literal[343,344] value=1 raw="1"
        properties[1]: Property[346,355] kind="init"
          key: Identifier[346,352] name="second"
          value: Literal[354,355] value=1 raw="1"
        properties[2]: Property[357,365] kind="init"
          key: Identifier[357,362] name="third"
          value: Literal[364,365] value=1 raw="1"
  body[4]: ExpressionStatement[370,422]
    expression: CallExpression[370,421]
      callee: Identifier[370,373] name="run"
      arguments[0]: Literal[374,379] value=false raw="false"
      arguments[1]: Literal[381,385] value=true raw="true"
      arguments[2]: ObjectExpression[387,420]
        properties[0]: Property[389,397] kind="init"
          key: Identifier[389,394] name="first"
          value: Literal[396,397] value=1 raw="1"
        properties[1]: Property[399,408] kind="init"
          key: Identifier[399,405] name="second"
          value: Literal[407,408] value=1 raw="1"
        properties[2]: Property[410,418] kind="init"
          key: Identifier[410,415] name="third"
          value: Literal[417,418] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function run(test, inner, item) {
  if (!test) {
    while (item.first--) console.log("first");
    while (item.second--) console.log("second");
  } else {
    if (inner) while (item.third--) console.log("third");
  }
}
run(true, false, { first: 1, second: 1, third: 1 });
run(true, true, { first: 1, second: 1, third: 1 });
run(false, false, { first: 1, second: 1, third: 1 });
run(false, true, { first: 1, second: 1, third: 1 });
```

## prints {"mode":"minify"}: code

```
function run(test,inner,item){if(!test){while(item.first--)console.log("first");while(item.second--)console.log("second")}else{if(inner)while(item.third--)console.log("third")}}run(true,false,{first:1,second:1,third:1});run(true,true,{first:1,second:1,third:1});run(false,false,{first:1,second:1,third:1});run(false,true,{first:1,second:1,third:1});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(test,inner,item){if(!test){for(;item.first--;)console.log("first");for(;item.second--;)console.log("second")}else if(inner)for(;item.third--;)console.log("third")}run(!0,!1,{first:1,second:1,third:1}),run(!0,!0,{first:1,second:1,third:1}),run(!1,!1,{first:1,second:1,third:1}),run(!1,!0,{first:1,second:1,third:1});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function run(e,t,i){if(!e){for(;i.first--;)console.log("first");for(;i.second--;)console.log("second")}else if(t)for(;i.third--;)console.log("third")}run(!0,!1,{first:1,second:1,third:1}),run(!0,!0,{first:1,second:1,third:1}),run(!1,!1,{first:1,second:1,third:1}),run(!1,!0,{first:1,second:1,third:1});
```

## prints {"mode":"copy"}: code

```
function run(test, inner, item) {
	if (!test) {
		while (item.first--) console.log("first");
		while (item.second--) console.log("second");
	} else {
		if (inner) while (item.third--) console.log("third");
	}
}
run(true, false, { first: 1, second: 1, third: 1 });
run(true, true, { first: 1, second: 1, third: 1 });
run(false, false, { first: 1, second: 1, third: 1 });
run(false, true, { first: 1, second: 1, third: 1 });

```

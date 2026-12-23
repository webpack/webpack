## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,27] ,[27,28] name[29,35] ,[35,36] name[37,41] )[41,42] {[43,44] if[46,48] ([49,50] name[50,54] )[54,55] return[56,62] ;[62,63] if[65,67] ([68,69] name[69,74] )[74,75] {[76,77] if[80,82] ([83,84] name[84,90] )[90,91] return[92,98] ;[98,99] }[101,102] else[103,107] if[108,110] ([111,112] name[112,116] )[116,117] return[118,124] ;[124,125] if[127,129] ([130,131] name[131,135] ==/!=/===/!==[136,138] name[139,145] )[145,146] return[147,153] true[154,158] ;[158,159] if[161,163] ([164,165] name[165,169] )[169,170] name[171,176] ([176,177] )[177,178] ;[178,179] if[181,183] ([184,185] name[185,191] )[191,192] name[193,197] ([197,198] )[198,199] ;[199,200] return[202,208] true[209,213] ;[213,214] }[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,235] ([235,236] true[236,240] ,[240,241] false[242,247] ,[247,248] true[249,253] ,[253,254] false[255,260] )[260,261] )[261,262] ;[262,263] name[264,271] .[271,272] name[272,275] ([275,276] name[276,282] ([282,283] false[283,288] ,[288,289] false[290,295] ,[295,296] num[297,298] ,[298,299] ([300,301] )[301,302] =>[303,305] name[306,313] .[313,314] name[314,317] ([317,318] string[318,324|319,323]="skip" )[324,325] )[325,326] )[326,327] ;[327,328] name[329,336] .[336,337] name[337,340] ([340,341] name[341,347] ([347,348] false[348,353] ,[353,354] false[355,360] ,[360,361] false[362,367] ,[367,368] true[369,373] )[373,374] )[374,375] ;[375,376] name[377,384] .[384,385] name[385,388] ([388,389] name[389,395] ([395,396] true[396,400] ,[400,401] false[402,407] ,[407,408] false[409,414] ,[414,415] false[416,421] )[421,422] )[422,423] ;[423,424] end=425
```

## parses: tree

```
Program[0,425] sourceType="module"
  body[0]: FunctionDeclaration[0,216]
    id: Identifier[9,15] name="choose"
    params[0]: Identifier[16,21] name="first"
    params[1]: Identifier[23,27] name="stop"
    params[2]: Identifier[29,35] name="second"
    params[3]: Identifier[37,41] name="last"
    body: BlockStatement[43,216]
      body[0]: IfStatement[46,63]
        test: Identifier[50,54] name="stop"
        consequent: ReturnStatement[56,63]
      body[1]: IfStatement[65,125]
        test: Identifier[69,74] name="first"
        consequent: BlockStatement[76,102]
          body: IfStatement[80,99]
            test: Identifier[84,90] name="second"
            consequent: ReturnStatement[92,99]
        alternate: IfStatement[108,125]
          test: Identifier[112,116] name="last"
          consequent: ReturnStatement[118,125]
      body[2]: IfStatement[127,159]
        test: BinaryExpression[131,145] operator="=="
          left: Identifier[131,135] name="stop"
          right: Identifier[139,145] name="second"
        consequent: ReturnStatement[147,159]
          argument: Literal[154,158] value=true raw="true"
      body[3]: IfStatement[161,179]
        test: Identifier[165,169] name="stop"
        consequent: ExpressionStatement[171,179]
          expression: CallExpression[171,178]
            callee: Identifier[171,176] name="first"
      body[4]: IfStatement[181,200]
        test: Identifier[185,191] name="second"
        consequent: ExpressionStatement[193,200]
          expression: CallExpression[193,199]
            callee: Identifier[193,197] name="last"
      body[5]: ReturnStatement[202,214]
        argument: Literal[209,213] value=true raw="true"
  body[1]: ExpressionStatement[217,263]
    expression: CallExpression[217,262]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: CallExpression[229,261]
        callee: Identifier[229,235] name="choose"
        arguments[0]: Literal[236,240] value=true raw="true"
        arguments[1]: Literal[242,247] value=false raw="false"
        arguments[2]: Literal[249,253] value=true raw="true"
        arguments[3]: Literal[255,260] value=false raw="false"
  body[2]: ExpressionStatement[264,328]
    expression: CallExpression[264,327]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments: CallExpression[276,326]
        callee: Identifier[276,282] name="choose"
        arguments[0]: Literal[283,288] value=false raw="false"
        arguments[1]: Literal[290,295] value=false raw="false"
        arguments[2]: Literal[297,298] value=1 raw="1"
        arguments[3]: ArrowFunctionExpression[300,325] expression
          body: CallExpression[306,325]
            callee: MemberExpression[306,317]
              object: Identifier[306,313] name="console"
              property: Identifier[314,317] name="log"
            arguments: Literal[318,324] value="skip" raw="\"skip\""
  body[3]: ExpressionStatement[329,376]
    expression: CallExpression[329,375]
      callee: MemberExpression[329,340]
        object: Identifier[329,336] name="console"
        property: Identifier[337,340] name="log"
      arguments: CallExpression[341,374]
        callee: Identifier[341,347] name="choose"
        arguments[0]: Literal[348,353] value=false raw="false"
        arguments[1]: Literal[355,360] value=false raw="false"
        arguments[2]: Literal[362,367] value=false raw="false"
        arguments[3]: Literal[369,373] value=true raw="true"
  body[4]: ExpressionStatement[377,424]
    expression: CallExpression[377,423]
      callee: MemberExpression[377,388]
        object: Identifier[377,384] name="console"
        property: Identifier[385,388] name="log"
      arguments: CallExpression[389,422]
        callee: Identifier[389,395] name="choose"
        arguments[0]: Literal[396,400] value=true raw="true"
        arguments[1]: Literal[402,407] value=false raw="false"
        arguments[2]: Literal[409,414] value=false raw="false"
        arguments[3]: Literal[416,421] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function choose(first, stop, second, last) {
  if (stop) return;
  if (first) {
    if (second) return;
  } else if (last) return;
  if (stop == second) return true;
  if (stop) first();
  if (second) last();
  return true;
}
console.log(choose(true, false, true, false));
console.log(choose(false, false, 1, () => console.log("skip")));
console.log(choose(false, false, false, true));
console.log(choose(true, false, false, false));
```

## prints {"mode":"minify"}: code

```
function choose(first,stop,second,last){if(stop)return;if(first){if(second)return}else if(last)return;if(stop==second)return true;if(stop)first();if(second)last();return true}console.log(choose(true,false,true,false));console.log(choose(false,false,1,()=>console.log("skip")));console.log(choose(false,false,false,true));console.log(choose(true,false,false,false));
```

## prints {"mode":"minify","compress":true,"mangle":false}: code

```
function choose(first,stop,second,last){if(!stop){if(first?second:last)return;return stop==second||(stop&&first(),second&&last()),!0}}console.log(choose(!0,!1,!0,!1)),console.log(choose(!1,!1,1,()=>console.log("skip"))),console.log(choose(!1,!1,!1,!0)),console.log(choose(!0,!1,!1,!1));
```

## prints {"mode":"copy"}: code

```
function choose(first, stop, second, last) {
	if (stop) return;
	if (first) {
		if (second) return;
	} else if (last) return;
	if (stop == second) return true;
	if (stop) first();
	if (second) last();
	return true;
}
console.log(choose(true, false, true, false));
console.log(choose(false, false, 1, () => console.log("skip")));
console.log(choose(false, false, false, true));
console.log(choose(true, false, false, false));

```

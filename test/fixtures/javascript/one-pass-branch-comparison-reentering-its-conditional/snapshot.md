## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] ,[20,21] name[22,26] ,[26,27] name[28,33] ,[33,34] name[35,39] )[39,40] {[41,42] return[44,50] ([51,52] name[52,56] ?[57,58] function[59,67] ([68,69] name[69,70] )[70,71] {[72,73] if[74,76] ([77,78] name[78,82] )[82,83] return[84,90] ;[90,91] return[92,98] name[99,100] ;[100,101] }[102,103] ([103,104] name[104,109] )[109,110] :[111,112] new[113,116] name[117,122] ([122,123] )[123,124] )[124,125] *[126,127] name[128,132] ;[132,133] }[134,135] function[137,145] name[146,154] ([154,155] name[155,159] ,[159,160] name[161,165] ,[165,166] name[167,172] ,[172,173] name[174,179] )[179,180] {[181,182] return[184,190] ([191,192] name[192,196] ?[197,198] function[199,207] ([208,209] name[209,210] )[210,211] {[212,213] if[214,216] ([217,218] name[218,222] )[222,223] return[224,230] ;[230,231] return[232,238] name[239,240] ;[240,241] }[242,243] ([243,244] name[244,249] )[249,250] :[251,252] new[253,256] name[257,262] ([262,263] )[263,264] )[264,265] </>/<=/>=[266,267] name[268,273] ;[273,274] }[275,276] function[278,286] name[287,294] ([294,295] name[295,299] ,[299,300] name[301,305] ,[305,306] name[307,312] ,[312,313] name[314,319] )[319,320] {[321,322] return[324,330] !/~[331,332] !/~[332,333] ([333,334] name[334,338] ?[339,340] function[341,349] ([350,351] name[351,352] )[352,353] {[354,355] if[356,358] ([359,360] name[360,364] )[364,365] return[366,372] ;[372,373] return[374,380] name[381,382] ;[382,383] }[384,385] ([385,386] name[386,391] )[391,392] :[393,394] name[395,400] )[400,401] ;[401,402] }[403,404] ([406,407] function[407,415] ([416,417] name[417,422] )[422,423] {[424,425] name[427,434] .[434,435] name[435,438] ([438,439] name[442,448] ([448,449] name[449,454] [[454,455] num[455,456] ][456,457] ,[457,458] name[459,464] [[464,465] num[465,466] ][466,467] ,[467,468] name[469,474] [[474,475] num[475,476] ][476,477] ,[477,478] name[479,484] [[484,485] num[485,486] ][486,487] )[487,488] ,[488,489] name[492,500] ([500,501] name[501,506] [[506,507] num[507,508] ][508,509] ,[509,510] name[511,516] [[516,517] num[517,518] ][518,519] ,[519,520] name[521,526] [[526,527] num[527,528] ][528,529] ,[529,530] name[531,536] [[536,537] num[537,538] ][538,539] )[539,540] ,[540,541] name[544,551] ([551,552] name[552,557] [[557,558] num[558,559] ][559,560] ,[560,561] name[562,567] [[567,568] num[568,569] ][569,570] ,[570,571] name[572,577] [[577,578] num[578,579] ][579,580] ,[580,581] name[582,587] [[587,588] num[588,589] ][589,590] )[590,591] )[593,594] ;[594,595] }[596,597] )[597,598] ([598,599] [[599,600] num[600,601] ,[601,602] num[603,604] ,[604,605] num[606,607] ,[607,608] num[609,610] ][610,611] )[611,612] ;[612,613] end=614
```

## parses: tree

```
Program[0,614] sourceType="module"
  body[0]: FunctionDeclaration[0,135]
    id: Identifier[9,15] name="summed"
    params[0]: Identifier[16,20] name="test"
    params[1]: Identifier[22,26] name="flag"
    params[2]: Identifier[28,33] name="value"
    params[3]: Identifier[35,39] name="size"
    body: BlockStatement[41,135]
      body: ReturnStatement[44,133]
        argument: BinaryExpression[51,132] operator="*"
          left: ConditionalExpression[52,124]
            test: Identifier[52,56] name="test"
            consequent: CallExpression[59,110]
              callee: FunctionExpression[59,103]
                params: Identifier[69,70] name="p"
                body: BlockStatement[72,103]
                  body[0]: IfStatement[74,91]
                    test: Identifier[78,82] name="flag"
                    consequent: ReturnStatement[84,91]
                  body[1]: ReturnStatement[92,101]
                    argument: Identifier[99,100] name="p"
              arguments: Identifier[104,109] name="value"
            alternate: NewExpression[113,124]
              callee: Identifier[117,122] name="Array"
          right: Identifier[128,132] name="size"
  body[1]: FunctionDeclaration[137,276]
    id: Identifier[146,154] name="compared"
    params[0]: Identifier[155,159] name="test"
    params[1]: Identifier[161,165] name="flag"
    params[2]: Identifier[167,172] name="value"
    params[3]: Identifier[174,179] name="limit"
    body: BlockStatement[181,276]
      body: ReturnStatement[184,274]
        argument: BinaryExpression[191,273] operator="<"
          left: ConditionalExpression[192,264]
            test: Identifier[192,196] name="test"
            consequent: CallExpression[199,250]
              callee: FunctionExpression[199,243]
                params: Identifier[209,210] name="p"
                body: BlockStatement[212,243]
                  body[0]: IfStatement[214,231]
                    test: Identifier[218,222] name="flag"
                    consequent: ReturnStatement[224,231]
                  body[1]: ReturnStatement[232,241]
                    argument: Identifier[239,240] name="p"
              arguments: Identifier[244,249] name="value"
            alternate: NewExpression[253,264]
              callee: Identifier[257,262] name="Array"
          right: Identifier[268,273] name="limit"
  body[2]: FunctionDeclaration[278,404]
    id: Identifier[287,294] name="flagged"
    params[0]: Identifier[295,299] name="test"
    params[1]: Identifier[301,305] name="flag"
    params[2]: Identifier[307,312] name="value"
    params[3]: Identifier[314,319] name="other"
    body: BlockStatement[321,404]
      body: ReturnStatement[324,402]
        argument: UnaryExpression[331,401] prefix operator="!"
          argument: UnaryExpression[332,401] prefix operator="!"
            argument: ConditionalExpression[334,400]
              test: Identifier[334,338] name="test"
              consequent: CallExpression[341,392]
                callee: FunctionExpression[341,385]
                  params: Identifier[351,352] name="p"
                  body: BlockStatement[354,385]
                    body[0]: IfStatement[356,373]
                      test: Identifier[360,364] name="flag"
                      consequent: ReturnStatement[366,373]
                    body[1]: ReturnStatement[374,383]
                      argument: Identifier[381,382] name="p"
                arguments: Identifier[386,391] name="value"
              alternate: Identifier[395,400] name="other"
  body[3]: ExpressionStatement[406,613]
    expression: CallExpression[406,612]
      callee: FunctionExpression[407,597]
        params: Identifier[417,422] name="input"
        body: BlockStatement[424,597]
          body: ExpressionStatement[427,595]
            expression: CallExpression[427,594]
              callee: MemberExpression[427,438]
                object: Identifier[427,434] name="console"
                property: Identifier[435,438] name="log"
              arguments[0]: CallExpression[442,488]
                callee: Identifier[442,448] name="summed"
                arguments[0]: MemberExpression[449,457] computed
                  object: Identifier[449,454] name="input"
                  property: Literal[455,456] value=0 raw="0"
                arguments[1]: MemberExpression[459,467] computed
                  object: Identifier[459,464] name="input"
                  property: Literal[465,466] value=1 raw="1"
                arguments[2]: MemberExpression[469,477] computed
                  object: Identifier[469,474] name="input"
                  property: Literal[475,476] value=2 raw="2"
                arguments[3]: MemberExpression[479,487] computed
                  object: Identifier[479,484] name="input"
                  property: Literal[485,486] value=3 raw="3"
              arguments[1]: CallExpression[492,540]
                callee: Identifier[492,500] name="compared"
                arguments[0]: MemberExpression[501,509] computed
                  object: Identifier[501,506] name="input"
                  property: Literal[507,508] value=0 raw="0"
                arguments[1]: MemberExpression[511,519] computed
                  object: Identifier[511,516] name="input"
                  property: Literal[517,518] value=1 raw="1"
                arguments[2]: MemberExpression[521,529] computed
                  object: Identifier[521,526] name="input"
                  property: Literal[527,528] value=2 raw="2"
                arguments[3]: MemberExpression[531,539] computed
                  object: Identifier[531,536] name="input"
                  property: Literal[537,538] value=3 raw="3"
              arguments[2]: CallExpression[544,591]
                callee: Identifier[544,551] name="flagged"
                arguments[0]: MemberExpression[552,560] computed
                  object: Identifier[552,557] name="input"
                  property: Literal[558,559] value=0 raw="0"
                arguments[1]: MemberExpression[562,570] computed
                  object: Identifier[562,567] name="input"
                  property: Literal[568,569] value=1 raw="1"
                arguments[2]: MemberExpression[572,580] computed
                  object: Identifier[572,577] name="input"
                  property: Literal[578,579] value=2 raw="2"
                arguments[3]: MemberExpression[582,590] computed
                  object: Identifier[582,587] name="input"
                  property: Literal[588,589] value=1 raw="1"
      arguments: ArrayExpression[599,611]
        elements[0]: Literal[600,601] value=1 raw="1"
        elements[1]: Literal[603,604] value=0 raw="0"
        elements[2]: Literal[606,607] value=2 raw="2"
        elements[3]: Literal[609,610] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function summed(test, flag, value, size) {
  return (
      test ? function (p) {
        if (flag) return;
        return p;
      }(value) : new Array()
    ) *
    size;
}

function compared(test, flag, value, limit) {
  return (
      test ? function (p) {
        if (flag) return;
        return p;
      }(value) : new Array()
    ) <
    limit;
}

function flagged(test, flag, value, other) {
  return !!(
    test ? function (p) {
      if (flag) return;
      return p;
    }(value) : other
  );
}

(
  function (input) {
    console.log(
      summed(input[0], input[1], input[2], input[3]),
      compared(input[0], input[1], input[2], input[3]),
      flagged(input[0], input[1], input[2], input[1])
    );
  }
)([1, 0, 2, 3]);
```

## prints {"mode":"minify"}: code

```
function summed(test,flag,value,size){return(test?function(p){if(flag)return;return p}(value):new Array)*size}function compared(test,flag,value,limit){return(test?function(p){if(flag)return;return p}(value):new Array)<limit}function flagged(test,flag,value,other){return!!(test?function(p){if(flag)return;return p}(value):other)}(function(input){console.log(summed(input[0],input[1],input[2],input[3]),compared(input[0],input[1],input[2],input[3]),flagged(input[0],input[1],input[2],input[1]))})([1,0,2,3]);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function summed(t,n,u,e){return(t?function(t){if(!n)return t}(u):[])*e}function compared(t,n,u,e){return(t?function(t){if(!n)return t}(u):[])<e}function flagged(t,n,u,e){return!!(t?function(t){if(!n)return t}(u):e)}!function(t){console.log(summed(t[0],t[1],t[2],t[3]),compared(t[0],t[1],t[2],t[3]),flagged(t[0],t[1],t[2],t[1]))}([1,0,2,3]);
```

## prints {"mode":"copy"}: code

```
function summed(test, flag, value, size) {
	return (test ? function (p) { if (flag) return; return p; }(value) : new Array()) * size;
}

function compared(test, flag, value, limit) {
	return (test ? function (p) { if (flag) return; return p; }(value) : new Array()) < limit;
}

function flagged(test, flag, value, other) {
	return !!(test ? function (p) { if (flag) return; return p; }(value) : other);
}

(function (input) {
	console.log(
		summed(input[0], input[1], input[2], input[3]),
		compared(input[0], input[1], input[2], input[3]),
		flagged(input[0], input[1], input[2], input[1])
	);
})([1, 0, 2, 3]);

```

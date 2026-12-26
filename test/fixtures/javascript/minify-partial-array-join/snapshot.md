## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] name[21,26] ,[26,27] name[28,32] )[32,33] {[34,35] return[37,43] [[44,45] name[45,50] ([50,51] )[51,52] ,[52,53] string[54,59|55,58]="foo" ,[59,60] num[61,62] ,[62,63] num[64,65] ,[65,66] num[67,68] ,[68,69] string[70,75|71,74]="bar" ,[75,76] name[77,81] ([81,82] )[82,83] ][83,84] .[84,85] name[85,89] ([89,90] string[90,92|91,91]="" )[92,93] ;[93,94] }[95,96] function[97,105] name[106,117] ([117,118] name[118,123] ,[123,124] name[125,129] )[129,130] {[131,132] return[134,140] [[141,142] name[142,147] ([147,148] )[148,149] ,[149,150] num[151,152] ,[152,153] num[154,155] ,[155,156] null[157,161] ,[161,162] void[163,167] num[168,169] ,[169,170] string[171,176|172,175]="foo" ,[176,177] string[178,183|179,182]="bar" ,[183,184] name[185,189] ([189,190] )[190,191] ][191,192] .[192,193] name[193,197] ([197,198] )[198,199] ;[199,200] }[201,202] function[203,211] name[212,222] ([222,223] name[223,228] ,[228,229] name[230,234] )[234,235] {[236,237] return[239,245] [[246,247] name[247,252] ([252,253] )[253,254] ,[254,255] num[256,257] ,[257,258] num[259,260] ,[260,261] null[262,266] ,[266,267] void[268,272] num[273,274] ,[274,275] string[276,281|277,280]="foo" ,[281,282] string[283,288|284,287]="bar" ,[288,289] name[290,294] ([294,295] )[295,296] ][296,297] .[297,298] name[298,302] ([302,303] null[303,307] )[307,308] ;[308,309] }[310,311] function[312,320] name[321,331] ([331,332] name[332,337] ,[337,338] name[339,343] ,[343,344] name[345,352] )[352,353] {[354,355] return[357,363] [[364,365] name[365,370] ([370,371] )[371,372] ,[372,373] num[374,375] ,[375,376] num[377,378] ,[378,379] void[380,384] name[385,392] ([392,393] )[393,394] ,[394,395] num[396,397] ,[397,398] num[399,400] ,[400,401] name[402,406] ([406,407] )[407,408] ][408,409] .[409,410] name[410,414] ([414,415] string[415,417|416,416]="" )[417,418] ;[418,419] }[420,421] function[422,430] name[431,443] ([443,444] name[444,450] )[450,451] {[452,453] return[455,461] [[462,463] num[463,464] ,[464,465] num[466,467] ,[467,468] ...[469,472] name[472,478] ,[478,479] num[480,481] ,[481,482] num[483,484] ][484,485] .[485,486] name[486,490] ([490,491] string[491,493|492,492]="" )[493,494] ;[494,495] }[496,497] function[498,506] name[507,517] ([517,518] name[518,523] )[523,524] {[525,526] return[528,534] [[535,536] name[536,541] ([541,542] )[542,543] ,[543,544] string[545,551|546,550]="LEFT" ,[551,552] string[553,560|554,559]="RIGHT" ][560,561] .[561,562] name[562,566] ([566,567] string[567,569|568,568]="" )[569,570] ;[570,571] }[572,573] function[574,582] name[583,596] ([596,597] name[597,602] )[602,603] {[604,605] return[607,613] [[614,615] name[615,620] ([620,621] )[621,622] ,[622,623] string[624,631|625,630]="alpha" ,[631,632] string[633,639|634,638]="beta" ,[639,640] string[641,648|642,647]="gamma" ][648,649] .[649,650] name[650,654] ([654,655] string[655,657|656,656]="" )[657,658] ;[658,659] }[660,661] end=662
```

## parses: tree

```
Program[0,662] sourceType="module"
  body[0]: FunctionDeclaration[0,96]
    id: Identifier[9,20] name="joinedEmpty"
    params[0]: Identifier[21,26] name="first"
    params[1]: Identifier[28,32] name="last"
    body: BlockStatement[34,96]
      body: ReturnStatement[37,94]
        argument: CallExpression[44,93]
          callee: MemberExpression[44,89]
            object: ArrayExpression[44,84]
              elements[0]: CallExpression[45,52]
                callee: Identifier[45,50] name="first"
              elements[1]: Literal[54,59] value="foo" raw="\"foo\""
              elements[2]: Literal[61,62] value=1 raw="1"
              elements[3]: Literal[64,65] value=2 raw="2"
              elements[4]: Literal[67,68] value=3 raw="3"
              elements[5]: Literal[70,75] value="bar" raw="\"bar\""
              elements[6]: CallExpression[77,83]
                callee: Identifier[77,81] name="last"
            property: Identifier[85,89] name="join"
          arguments: Literal[90,92] raw="\"\""
  body[1]: FunctionDeclaration[97,202]
    id: Identifier[106,117] name="joinedComma"
    params[0]: Identifier[118,123] name="first"
    params[1]: Identifier[125,129] name="last"
    body: BlockStatement[131,202]
      body: ReturnStatement[134,200]
        argument: CallExpression[141,199]
          callee: MemberExpression[141,197]
            object: ArrayExpression[141,192]
              elements[0]: CallExpression[142,149]
                callee: Identifier[142,147] name="first"
              elements[1]: Literal[151,152] value=1 raw="1"
              elements[2]: Literal[154,155] value=2 raw="2"
              elements[3]: Literal[157,161] raw="null"
              elements[4]: UnaryExpression[163,169] prefix operator="void"
                argument: Literal[168,169] value=0 raw="0"
              elements[5]: Literal[171,176] value="foo" raw="\"foo\""
              elements[6]: Literal[178,183] value="bar" raw="\"bar\""
              elements[7]: CallExpression[185,191]
                callee: Identifier[185,189] name="last"
            property: Identifier[193,197] name="join"
  body[2]: FunctionDeclaration[203,311]
    id: Identifier[212,222] name="joinedNull"
    params[0]: Identifier[223,228] name="first"
    params[1]: Identifier[230,234] name="last"
    body: BlockStatement[236,311]
      body: ReturnStatement[239,309]
        argument: CallExpression[246,308]
          callee: MemberExpression[246,302]
            object: ArrayExpression[246,297]
              elements[0]: CallExpression[247,254]
                callee: Identifier[247,252] name="first"
              elements[1]: Literal[256,257] value=1 raw="1"
              elements[2]: Literal[259,260] value=2 raw="2"
              elements[3]: Literal[262,266] raw="null"
              elements[4]: UnaryExpression[268,274] prefix operator="void"
                argument: Literal[273,274] value=0 raw="0"
              elements[5]: Literal[276,281] value="foo" raw="\"foo\""
              elements[6]: Literal[283,288] value="bar" raw="\"bar\""
              elements[7]: CallExpression[290,296]
                callee: Identifier[290,294] name="last"
            property: Identifier[298,302] name="join"
          arguments: Literal[303,307] raw="null"
  body[3]: FunctionDeclaration[312,421]
    id: Identifier[321,331] name="joinedVoid"
    params[0]: Identifier[332,337] name="first"
    params[1]: Identifier[339,343] name="last"
    params[2]: Identifier[345,352] name="observe"
    body: BlockStatement[354,421]
      body: ReturnStatement[357,419]
        argument: CallExpression[364,418]
          callee: MemberExpression[364,414]
            object: ArrayExpression[364,409]
              elements[0]: CallExpression[365,372]
                callee: Identifier[365,370] name="first"
              elements[1]: Literal[374,375] value=1 raw="1"
              elements[2]: Literal[377,378] value=2 raw="2"
              elements[3]: UnaryExpression[380,394] prefix operator="void"
                argument: CallExpression[385,394]
                  callee: Identifier[385,392] name="observe"
              elements[4]: Literal[396,397] value=3 raw="3"
              elements[5]: Literal[399,400] value=4 raw="4"
              elements[6]: CallExpression[402,408]
                callee: Identifier[402,406] name="last"
            property: Identifier[410,414] name="join"
          arguments: Literal[415,417] raw="\"\""
  body[4]: FunctionDeclaration[422,497]
    id: Identifier[431,443] name="joinedSpread"
    params: Identifier[444,450] name="values"
    body: BlockStatement[452,497]
      body: ReturnStatement[455,495]
        argument: CallExpression[462,494]
          callee: MemberExpression[462,490]
            object: ArrayExpression[462,485]
              elements[0]: Literal[463,464] value=1 raw="1"
              elements[1]: Literal[466,467] value=2 raw="2"
              elements[2]: SpreadElement[469,478]
                argument: Identifier[472,478] name="values"
              elements[3]: Literal[480,481] value=3 raw="3"
              elements[4]: Literal[483,484] value=4 raw="4"
            property: Identifier[486,490] name="join"
          arguments: Literal[491,493] raw="\"\""
  body[5]: FunctionDeclaration[498,573]
    id: Identifier[507,517] name="joinedPair"
    params: Identifier[518,523] name="first"
    body: BlockStatement[525,573]
      body: ReturnStatement[528,571]
        argument: CallExpression[535,570]
          callee: MemberExpression[535,566]
            object: ArrayExpression[535,561]
              elements[0]: CallExpression[536,543]
                callee: Identifier[536,541] name="first"
              elements[1]: Literal[545,551] value="LEFT" raw="\"LEFT\""
              elements[2]: Literal[553,560] value="RIGHT" raw="\"RIGHT\""
            property: Identifier[562,566] name="join"
          arguments: Literal[567,569] raw="\"\""
  body[6]: FunctionDeclaration[574,661]
    id: Identifier[583,596] name="joinedStrings"
    params: Identifier[597,602] name="first"
    body: BlockStatement[604,661]
      body: ReturnStatement[607,659]
        argument: CallExpression[614,658]
          callee: MemberExpression[614,654]
            object: ArrayExpression[614,649]
              elements[0]: CallExpression[615,622]
                callee: Identifier[615,620] name="first"
              elements[1]: Literal[624,631] value="alpha" raw="\"alpha\""
              elements[2]: Literal[633,639] value="beta" raw="\"beta\""
              elements[3]: Literal[641,648] value="gamma" raw="\"gamma\""
            property: Identifier[650,654] name="join"
          arguments: Literal[655,657] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function joinedEmpty(first, last) {
  return [first(), "foo", 1, 2, 3, "bar", last()].join("");
}
function joinedComma(first, last) {
  return [first(), 1, 2, null, void 0, "foo", "bar", last()].join();
}
function joinedNull(first, last) {
  return [first(), 1, 2, null, void 0, "foo", "bar", last()].join(null);
}
function joinedVoid(first, last, observe) {
  return [first(), 1, 2, void observe(), 3, 4, last()].join("");
}
function joinedSpread(values) {
  return [1, 2, ...values, 3, 4].join("");
}
function joinedPair(first) {
  return [first(), "LEFT", "RIGHT"].join("");
}
function joinedStrings(first) {
  return [first(), "alpha", "beta", "gamma"].join("");
}
```

## prints {"mode":"minify"}: code

```
function joinedEmpty(first,last){return[first(),"foo",1,2,3,"bar",last()].join("")}function joinedComma(first,last){return[first(),1,2,null,void 0,"foo","bar",last()].join()}function joinedNull(first,last){return[first(),1,2,null,void 0,"foo","bar",last()].join(null)}function joinedVoid(first,last,observe){return[first(),1,2,void observe(),3,4,last()].join("")}function joinedSpread(values){return[1,2,...values,3,4].join("")}function joinedPair(first){return[first(),"LEFT","RIGHT"].join("")}function joinedStrings(first){return[first(),"alpha","beta","gamma"].join("")}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
function joinedEmpty(first,last){return[first(),`foo123bar`,last()].join(``)}function joinedComma(first,last){return[first(),`1,2,,,foo,bar`,last()].join()}function joinedNull(first,last){return[first(),1,2,null,void 0,`foo`,`bar`,last()].join(null)}function joinedVoid(first,last,observe){return[first(),1,2,void observe(),3,4,last()].join(``)}function joinedSpread(values){return[1,2,...values,3,4].join(``)}function joinedPair(first){return[first(),`LEFT`,`RIGHT`].join(``)}function joinedStrings(first){return[first(),`alpha`,`beta`,`gamma`].join(``)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"evaluate":false},"mangle":false}: code

```
function joinedEmpty(first,last){return[first(),`foo123bar`,last()].join(``)}function joinedComma(first,last){return[first(),`1,2,,,foo,bar`,last()].join()}function joinedNull(first,last){return[first(),1,2,null,void 0,`foo`,`bar`,last()].join(null)}function joinedVoid(first,last,observe){return[first(),1,2,void observe(),3,4,last()].join(``)}function joinedSpread(values){return[1,2,...values,3,4].join(``)}function joinedPair(first){return[first(),`LEFT`,`RIGHT`].join(``)}function joinedStrings(first){return[first(),`alpha`,`beta`,`gamma`].join(``)}
```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false,"evaluate":true,"unsafe":true},"mangle":false}: code

```
function joinedEmpty(first,last){return[first(),`foo123bar`,last()].join(``)}function joinedComma(first,last){return[first(),`1,2,,,foo,bar`,last()].join()}function joinedNull(first,last){return[first(),1,2,null,void 0,`foo`,`bar`,last()].join(null)}function joinedVoid(first,last,observe){return[first(),1,2,void observe(),3,4,last()].join(``)}function joinedSpread(values){return[1,2,...values,3,4].join(``)}function joinedPair(first){return[first(),`LEFT`,`RIGHT`].join(``)}function joinedStrings(first){return[first(),`alpha`,`beta`,`gamma`].join(``)}
```

## prints {"mode":"copy"}: code

```
function joinedEmpty(first, last) {
	return [first(), "foo", 1, 2, 3, "bar", last()].join("");
}
function joinedComma(first, last) {
	return [first(), 1, 2, null, void 0, "foo", "bar", last()].join();
}
function joinedNull(first, last) {
	return [first(), 1, 2, null, void 0, "foo", "bar", last()].join(null);
}
function joinedVoid(first, last, observe) {
	return [first(), 1, 2, void observe(), 3, 4, last()].join("");
}
function joinedSpread(values) {
	return [1, 2, ...values, 3, 4].join("");
}
function joinedPair(first) {
	return [first(), "LEFT", "RIGHT"].join("");
}
function joinedStrings(first) {
	return [first(), "alpha", "beta", "gamma"].join("");
}

```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"pristineGlobals":false},"mangle":false}: code

```
function joinedEmpty(first,last){return[first(),`foo`,1,2,3,`bar`,last()].join(``)}function joinedComma(first,last){return[first(),1,2,null,void 0,`foo`,`bar`,last()].join()}function joinedNull(first,last){return[first(),1,2,null,void 0,`foo`,`bar`,last()].join(null)}function joinedVoid(first,last,observe){return[first(),1,2,void observe(),3,4,last()].join(``)}function joinedSpread(values){return[1,2,...values,3,4].join(``)}function joinedPair(first){return[first(),`LEFT`,`RIGHT`].join(``)}function joinedStrings(first){return[first(),`alpha`,`beta`,`gamma`].join(``)}
```

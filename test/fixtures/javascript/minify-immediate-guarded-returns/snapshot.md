## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,29] ,[29,30] name[31,41] ,[41,42] name[43,54] )[54,55] {[56,57] return[59,65] ([66,67] function[67,75] ([76,77] )[77,78] {[79,80] if[83,85] ([86,87] name[87,92] )[92,93] return[94,100] name[101,111] ;[111,112] if[115,117] ([118,119] name[119,125] )[125,126] return[127,133] name[134,145] ;[145,146] }[148,149] )[149,150] ([150,151] )[151,152] ;[152,153] }[154,155] name[156,163] .[163,164] name[164,167] ([167,168] name[170,176] ([176,177] true[177,181] ,[181,182] true[183,187] ,[187,188] string[189,196|190,195]="first" ,[196,197] string[198,206|199,205]="second" )[206,207] ,[207,208] name[210,216] ([216,217] false[217,222] ,[222,223] true[224,228] ,[228,229] string[230,237|231,236]="first" ,[237,238] string[239,247|240,246]="second" )[247,248] ,[248,249] name[251,257] ([257,258] false[258,263] ,[263,264] false[265,270] ,[270,271] string[272,279|273,278]="first" ,[279,280] string[281,289|282,288]="second" )[289,290] )[291,292] ;[292,293] function[294,302] name[303,313] ([313,314] name[314,319] ,[319,320] name[321,327] )[327,328] {[329,330] return[332,338] ([339,340] function[340,348] ([349,350] )[350,351] {[352,353] if[356,358] ([359,360] name[360,365] )[365,366] return[367,373] this[374,378] ;[378,379] if[382,384] ([385,386] name[386,392] )[392,393] return[394,400] name[401,410] ;[410,411] }[413,414] )[414,415] ([415,416] )[416,417] ;[417,418] }[419,420] name[421,428] .[428,429] name[429,432] ([432,433] name[433,443] .[443,444] name[444,448] ([448,449] {[449,450] }[450,451] ,[451,452] true[453,457] ,[457,458] false[459,464] )[464,465] ==/!=/===/!==[466,469] name[470,480] )[480,481] ;[481,482] name[483,490] .[490,491] name[491,494] ([494,495] name[495,505] ([505,506] false[506,511] ,[511,512] true[513,517] )[517,518] .[518,519] name[519,525] )[525,526] ;[526,527] function[528,536] name[537,550] ([550,551] name[551,556] ,[556,557] name[558,564] )[564,565] {[566,567] return[569,575] ([576,577] function[577,585] ([586,587] )[587,588] {[589,590] if[593,595] ([596,597] name[597,602] )[602,603] return[604,610] num[611,612] ;[612,613] if[616,618] ([619,620] name[620,626] )[626,627] return[628,634] num[635,636] ;[636,637] else[640,644] return[645,651] num[652,653] ;[653,654] }[656,657] )[657,658] ([658,659] )[659,660] ;[660,661] }[662,663] name[664,671] .[671,672] name[672,675] ([675,676] name[676,689] ([689,690] false[690,695] ,[695,696] false[697,702] )[702,703] )[703,704] ;[704,705] end=706
```

## parses: tree

```
Program[0,706] sourceType="module"
  body[0]: FunctionDeclaration[0,155]
    id: Identifier[9,15] name="values"
    params[0]: Identifier[16,21] name="first"
    params[1]: Identifier[23,29] name="second"
    params[2]: Identifier[31,41] name="firstValue"
    params[3]: Identifier[43,54] name="secondValue"
    body: BlockStatement[56,155]
      body: ReturnStatement[59,153]
        argument: CallExpression[66,152]
          callee: FunctionExpression[67,149]
            body: BlockStatement[79,149]
              body[0]: IfStatement[83,112]
                test: Identifier[87,92] name="first"
                consequent: ReturnStatement[94,112]
                  argument: Identifier[101,111] name="firstValue"
              body[1]: IfStatement[115,146]
                test: Identifier[119,125] name="second"
                consequent: ReturnStatement[127,146]
                  argument: Identifier[134,145] name="secondValue"
  body[1]: ExpressionStatement[156,293]
    expression: CallExpression[156,292]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments[0]: CallExpression[170,207]
        callee: Identifier[170,176] name="values"
        arguments[0]: Literal[177,181] value=true raw="true"
        arguments[1]: Literal[183,187] value=true raw="true"
        arguments[2]: Literal[189,196] value="first" raw="\"first\""
        arguments[3]: Literal[198,206] value="second" raw="\"second\""
      arguments[1]: CallExpression[210,248]
        callee: Identifier[210,216] name="values"
        arguments[0]: Literal[217,222] value=false raw="false"
        arguments[1]: Literal[224,228] value=true raw="true"
        arguments[2]: Literal[230,237] value="first" raw="\"first\""
        arguments[3]: Literal[239,247] value="second" raw="\"second\""
      arguments[2]: CallExpression[251,290]
        callee: Identifier[251,257] name="values"
        arguments[0]: Literal[258,263] value=false raw="false"
        arguments[1]: Literal[265,270] value=false raw="false"
        arguments[2]: Literal[272,279] value="first" raw="\"first\""
        arguments[3]: Literal[281,289] value="second" raw="\"second\""
  body[2]: FunctionDeclaration[294,420]
    id: Identifier[303,313] name="ownContext"
    params[0]: Identifier[314,319] name="first"
    params[1]: Identifier[321,327] name="second"
    body: BlockStatement[329,420]
      body: ReturnStatement[332,418]
        argument: CallExpression[339,417]
          callee: FunctionExpression[340,414]
            body: BlockStatement[352,414]
              body[0]: IfStatement[356,379]
                test: Identifier[360,365] name="first"
                consequent: ReturnStatement[367,379]
                  argument: ThisExpression[374,378]
              body[1]: IfStatement[382,411]
                test: Identifier[386,392] name="second"
                consequent: ReturnStatement[394,411]
                  argument: Identifier[401,410] name="arguments"
  body[3]: ExpressionStatement[421,482]
    expression: CallExpression[421,481]
      callee: MemberExpression[421,432]
        object: Identifier[421,428] name="console"
        property: Identifier[429,432] name="log"
      arguments: BinaryExpression[433,480] operator="==="
        left: CallExpression[433,465]
          callee: MemberExpression[433,448]
            object: Identifier[433,443] name="ownContext"
            property: Identifier[444,448] name="call"
          arguments[0]: ObjectExpression[449,451]
          arguments[1]: Literal[453,457] value=true raw="true"
          arguments[2]: Literal[459,464] value=false raw="false"
        right: Identifier[470,480] name="globalThis"
  body[4]: ExpressionStatement[483,527]
    expression: CallExpression[483,526]
      callee: MemberExpression[483,494]
        object: Identifier[483,490] name="console"
        property: Identifier[491,494] name="log"
      arguments: MemberExpression[495,525]
        object: CallExpression[495,518]
          callee: Identifier[495,505] name="ownContext"
          arguments[0]: Literal[506,511] value=false raw="false"
          arguments[1]: Literal[513,517] value=true raw="true"
        property: Identifier[519,525] name="length"
  body[5]: FunctionDeclaration[528,663]
    id: Identifier[537,550] name="withAlternate"
    params[0]: Identifier[551,556] name="first"
    params[1]: Identifier[558,564] name="second"
    body: BlockStatement[566,663]
      body: ReturnStatement[569,661]
        argument: CallExpression[576,660]
          callee: FunctionExpression[577,657]
            body: BlockStatement[589,657]
              body[0]: IfStatement[593,613]
                test: Identifier[597,602] name="first"
                consequent: ReturnStatement[604,613]
                  argument: Literal[611,612] value=1 raw="1"
              body[1]: IfStatement[616,654]
                test: Identifier[620,626] name="second"
                consequent: ReturnStatement[628,637]
                  argument: Literal[635,636] value=2 raw="2"
                alternate: ReturnStatement[645,654]
                  argument: Literal[652,653] value=3 raw="3"
  body[6]: ExpressionStatement[664,705]
    expression: CallExpression[664,704]
      callee: MemberExpression[664,675]
        object: Identifier[664,671] name="console"
        property: Identifier[672,675] name="log"
      arguments: CallExpression[676,703]
        callee: Identifier[676,689] name="withAlternate"
        arguments[0]: Literal[690,695] value=false raw="false"
        arguments[1]: Literal[697,702] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function values(first, second, firstValue, secondValue) {
  return function () {
    if (first) return firstValue;
    if (second) return secondValue;
  }();
}
console.log(
  values(true, true, "first", "second"),
  values(false, true, "first", "second"),
  values(false, false, "first", "second")
);
function ownContext(first, second) {
  return function () {
    if (first) return this;
    if (second) return arguments;
  }();
}
console.log(ownContext.call({}, true, false) === globalThis);
console.log(ownContext(false, true).length);
function withAlternate(first, second) {
  return function () {
    if (first) return 1;
    if (second) return 2; else return 3;
  }();
}
console.log(withAlternate(false, false));
```

## prints {"mode":"minify"}: code

```
function values(first,second,firstValue,secondValue){return function(){if(first)return firstValue;if(second)return secondValue}()}console.log(values(true,true,"first","second"),values(false,true,"first","second"),values(false,false,"first","second"));function ownContext(first,second){return function(){if(first)return this;if(second)return arguments}()}console.log(ownContext.call({},true,false)===globalThis);console.log(ownContext(false,true).length);function withAlternate(first,second){return function(){if(first)return 1;if(second)return 2;else return 3}()}console.log(withAlternate(false,false));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function values(first,second,firstValue,secondValue){return first?firstValue:second?secondValue:void 0}console.log(values(!0,!0,"first","second"),values(!1,!0,"first","second"),values(!1,!1,"first","second"));function ownContext(first,second){return function(){if(first)return this;if(second)return arguments}()}console.log(ownContext.call({},!0,!1)===globalThis),console.log(ownContext(!1,!0).length);function withAlternate(first,second){return first?1:second?2:3}console.log(withAlternate(!1,!1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function values(e,n,t,s){return e?t:n?s:void 0}console.log(values(!0,!0,"first","second"),values(!1,!0,"first","second"),values(!1,!1,"first","second"));function ownContext(e,n){return function(){if(e)return this;if(n)return arguments}()}console.log(ownContext.call({},!0,!1)===globalThis),console.log(ownContext(!1,!0).length);function withAlternate(e,n){return e?1:n?2:3}console.log(withAlternate(!1,!1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function values(first,second,firstValue,secondValue){return first?firstValue:second?secondValue:void 0}console.log(values(!0,!0,"first","second"),values(!1,!0,"first","second"),values(!1,!1,"first","second"));function ownContext(first,second){return function(){if(first)return this;if(second)return arguments}()}console.log(ownContext.call({},!0,!1)===globalThis),console.log(ownContext(!1,!0).length),console.log(3);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e,n,t,s){return e?t:n?s:void 0}console.log(e(!0,!0,"first","second"),e(!1,!0,"first","second"),e(!1,!1,"first","second"));function n(e,n){return function(){if(e)return this;if(n)return arguments}()}console.log(n.call({},!0,!1)===globalThis),console.log(n(!1,!0).length),console.log(3);
```

## prints {"mode":"copy"}: code

```
function values(first, second, firstValue, secondValue) {
	return (function () {
		if (first) return firstValue;
		if (second) return secondValue;
	})();
}
console.log(
	values(true, true, "first", "second"),
	values(false, true, "first", "second"),
	values(false, false, "first", "second")
);
function ownContext(first, second) {
	return (function () {
		if (first) return this;
		if (second) return arguments;
	})();
}
console.log(ownContext.call({}, true, false) === globalThis);
console.log(ownContext(false, true).length);
function withAlternate(first, second) {
	return (function () {
		if (first) return 1;
		if (second) return 2;
		else return 3;
	})();
}
console.log(withAlternate(false, false));

```

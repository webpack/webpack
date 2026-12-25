## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,118|82,118|80,82]// const[119,124] name[125,128] =[129,130] [[131,132] ][132,133] ;[133,134] const[135,140] name[141,145] =[146,147] ([148,149] name[149,153] )[153,154] =>[155,157] {[158,159] name[161,164] .[164,165] name[165,169] ([169,170] name[170,174] )[174,175] ;[175,176] return[178,184] {[185,186] name[187,189] :[189,190] ([191,192] name[192,200] )[200,201] =>[202,204] name[205,208] .[208,209] name[209,213] ([213,214] typeof[214,220] name[221,229] ([229,230] )[230,231] )[231,232] }[233,234] ;[234,235] }[236,237] ;[237,238] ([239,240] ([240,241] )[241,242] =>[243,245] {[246,247] const[249,254] name[255,260] =[261,262] name[263,267] ([267,268] string[268,277|269,276]="closure" )[277,278] ;[278,279] return[281,287] ([288,289] )[289,290] =>[291,293] name[294,299] ;[299,300] }[301,302] )[302,303] ([303,304] )[304,305] ;[305,306] ([307,308] ([308,309] )[309,310] =>[311,313] {[314,315] const[317,322] name[323,329] =[330,331] name[332,336] ([336,337] string[337,345|338,344]="called" )[345,346] ;[346,347] return[349,355] ([356,357] ([357,358] )[358,359] =>[360,362] name[363,369] )[369,370] ([370,371] )[371,372] ;[372,373] }[374,375] )[375,376] ([376,377] )[377,378] ;[378,379] !/~[380,381] function[381,389] ([390,391] )[391,392] {[393,394] const[396,401] name[402,407] =[408,409] name[410,414] ([414,415] string[415,425|416,424]="function" )[425,426] ;[426,427] return[429,435] ([436,437] function[437,445] ([446,447] )[447,448] {[449,450] return[453,459] name[460,465] ;[465,466] }[468,469] )[469,470] ([470,471] )[471,472] ;[472,473] }[474,475] ([475,476] )[476,477] ;[477,478] ([479,480] ([480,481] )[481,482] =>[483,485] {[486,487] const[489,494] name[495,501] =[502,503] name[504,508] ([508,509] string[509,514|510,513]="two" )[514,515] ,[515,516] name[517,522] =[523,524] name[525,529] ([529,530] string[530,537|531,536]="names" )[537,538] ;[538,539] return[541,547] ([548,549] ([549,550] )[550,551] =>[552,554] name[555,561] ==/!=/===/!==[562,565] name[566,571] )[571,572] ([572,573] )[573,574] ;[574,575] }[576,577] )[577,578] ([578,579] )[579,580] ;[580,581] ([582,583] ([583,584] )[584,585] =>[586,588] {[589,590] const[592,597] name[598,603] =[604,605] name[606,610] ([610,611] string[611,621|612,620]="listener" )[621,622] ;[622,623] return[625,631] name[632,637] .[637,638] name[638,640] ([640,641] ([641,642] )[642,643] =>[644,646] name[647,652] )[652,653] ;[653,654] }[655,656] )[656,657] ([657,658] )[658,659] ;[659,660] if[661,663] ([664,665] name[665,668] .[668,669] name[669,675] )[675,676] {[677,678] ([680,681] ([681,682] )[682,683] =>[684,686] {[687,688] const[691,696] name[697,704] =[705,706] name[707,711] ([711,712] string[712,720|713,719]="branch" )[720,721] ;[721,722] return[725,731] ([732,733] )[733,734] =>[735,737] name[738,745] ;[745,746] }[748,749] )[749,750] ([750,751] )[751,752] ;[752,753] }[754,755] else[756,760] name[761,764] .[764,765] name[765,769] ([769,770] string[770,776|771,775]="none" )[776,777] ;[777,778] name[779,786] .[786,787] name[787,790] ([790,791] name[791,794] .[794,795] name[795,799] ([799,800] )[800,801] )[801,802] ;[802,803] end=804
```

## parses: tree

```
Program[0,804] sourceType="module"
  body[0]: VariableDeclaration[119,134] kind="const"
    declarations: VariableDeclarator[125,133]
      id: Identifier[125,128] name="log"
      init: ArrayExpression[131,133]
  body[1]: VariableDeclaration[135,238] kind="const"
    declarations: VariableDeclarator[141,237]
      id: Identifier[141,145] name="make"
      init: ArrowFunctionExpression[148,237]
        params: Identifier[149,153] name="name"
        body: BlockStatement[158,237]
          body[0]: ExpressionStatement[161,176]
            expression: CallExpression[161,175]
              callee: MemberExpression[161,169]
                object: Identifier[161,164] name="log"
                property: Identifier[165,169] name="push"
              arguments: Identifier[170,174] name="name"
          body[1]: ReturnStatement[178,235]
            argument: ObjectExpression[185,234]
              properties: Property[187,232] kind="init"
                key: Identifier[187,189] name="on"
                value: ArrowFunctionExpression[191,232] expression
                  params: Identifier[192,200] name="listener"
                  body: CallExpression[205,232]
                    callee: MemberExpression[205,213]
                      object: Identifier[205,208] name="log"
                      property: Identifier[209,213] name="push"
                    arguments: UnaryExpression[214,231] prefix operator="typeof"
                      argument: CallExpression[221,231]
                        callee: Identifier[221,229] name="listener"
  body[2]: ExpressionStatement[239,306]
    expression: CallExpression[239,305]
      callee: ArrowFunctionExpression[240,302]
        body: BlockStatement[246,302]
          body[0]: VariableDeclaration[249,279] kind="const"
            declarations: VariableDeclarator[255,278]
              id: Identifier[255,260] name="first"
              init: CallExpression[263,278]
                callee: Identifier[263,267] name="make"
                arguments: Literal[268,277] value="closure" raw="\"closure\""
          body[1]: ReturnStatement[281,300]
            argument: ArrowFunctionExpression[288,299] expression
              body: Identifier[294,299] name="first"
  body[3]: ExpressionStatement[307,379]
    expression: CallExpression[307,378]
      callee: ArrowFunctionExpression[308,375]
        body: BlockStatement[314,375]
          body[0]: VariableDeclaration[317,347] kind="const"
            declarations: VariableDeclarator[323,346]
              id: Identifier[323,329] name="second"
              init: CallExpression[332,346]
                callee: Identifier[332,336] name="make"
                arguments: Literal[337,345] value="called" raw="\"called\""
          body[1]: ReturnStatement[349,373]
            argument: CallExpression[356,372]
              callee: ArrowFunctionExpression[357,369] expression
                body: Identifier[363,369] name="second"
  body[4]: ExpressionStatement[380,478]
    expression: UnaryExpression[380,477] prefix operator="!"
      argument: CallExpression[381,477]
        callee: FunctionExpression[381,475]
          body: BlockStatement[393,475]
            body[0]: VariableDeclaration[396,427] kind="const"
              declarations: VariableDeclarator[402,426]
                id: Identifier[402,407] name="third"
                init: CallExpression[410,426]
                  callee: Identifier[410,414] name="make"
                  arguments: Literal[415,425] value="function" raw="\"function\""
            body[1]: ReturnStatement[429,473]
              argument: CallExpression[436,472]
                callee: FunctionExpression[437,469]
                  body: BlockStatement[449,469]
                    body: ReturnStatement[453,466]
                      argument: Identifier[460,465] name="third"
  body[5]: ExpressionStatement[479,581]
    expression: CallExpression[479,580]
      callee: ArrowFunctionExpression[480,577]
        body: BlockStatement[486,577]
          body[0]: VariableDeclaration[489,539] kind="const"
            declarations[0]: VariableDeclarator[495,515]
              id: Identifier[495,501] name="fourth"
              init: CallExpression[504,515]
                callee: Identifier[504,508] name="make"
                arguments: Literal[509,514] value="two" raw="\"two\""
            declarations[1]: VariableDeclarator[517,538]
              id: Identifier[517,522] name="fifth"
              init: CallExpression[525,538]
                callee: Identifier[525,529] name="make"
                arguments: Literal[530,537] value="names" raw="\"names\""
          body[1]: ReturnStatement[541,575]
            argument: CallExpression[548,574]
              callee: ArrowFunctionExpression[549,571] expression
                body: BinaryExpression[555,571] operator="==="
                  left: Identifier[555,561] name="fourth"
                  right: Identifier[566,571] name="fifth"
  body[6]: ExpressionStatement[582,660]
    expression: CallExpression[582,659]
      callee: ArrowFunctionExpression[583,656]
        body: BlockStatement[589,656]
          body[0]: VariableDeclaration[592,623] kind="const"
            declarations: VariableDeclarator[598,622]
              id: Identifier[598,603] name="sixth"
              init: CallExpression[606,622]
                callee: Identifier[606,610] name="make"
                arguments: Literal[611,621] value="listener" raw="\"listener\""
          body[1]: ReturnStatement[625,654]
            argument: CallExpression[632,653]
              callee: MemberExpression[632,640]
                object: Identifier[632,637] name="sixth"
                property: Identifier[638,640] name="on"
              arguments: ArrowFunctionExpression[641,652] expression
                body: Identifier[647,652] name="sixth"
  body[7]: IfStatement[661,778]
    test: MemberExpression[665,675]
      object: Identifier[665,668] name="log"
      property: Identifier[669,675] name="length"
    consequent: BlockStatement[677,755]
      body: ExpressionStatement[680,753]
        expression: CallExpression[680,752]
          callee: ArrowFunctionExpression[681,749]
            body: BlockStatement[687,749]
              body[0]: VariableDeclaration[691,722] kind="const"
                declarations: VariableDeclarator[697,721]
                  id: Identifier[697,704] name="seventh"
                  init: CallExpression[707,721]
                    callee: Identifier[707,711] name="make"
                    arguments: Literal[712,720] value="branch" raw="\"branch\""
              body[1]: ReturnStatement[725,746]
                argument: ArrowFunctionExpression[732,745] expression
                  body: Identifier[738,745] name="seventh"
    alternate: ExpressionStatement[761,778]
      expression: CallExpression[761,777]
        callee: MemberExpression[761,769]
          object: Identifier[761,764] name="log"
          property: Identifier[765,769] name="push"
        arguments: Literal[770,776] value="none" raw="\"none\""
  body[8]: ExpressionStatement[779,803]
    expression: CallExpression[779,802]
      callee: MemberExpression[779,790]
        object: Identifier[779,786] name="console"
        property: Identifier[787,790] name="log"
      arguments: CallExpression[791,801]
        callee: MemberExpression[791,799]
          object: Identifier[791,794] name="log"
          property: Identifier[795,799] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const make = (name) => {
  log.push(name);
  return { on: (listener) => log.push(typeof listener()) };
};
(
  () => {
    const first = make("closure");
    return () => first;
  }
)();
(
  () => {
    const second = make("called");
    return (() => second)();
  }
)();
!function () {
  const third = make("function");
  return function () {
    return third;
  }();
}();
(
  () => {
    const fourth = make("two"), fifth = make("names");
    return (() => fourth === fifth)();
  }
)();
(
  () => {
    const sixth = make("listener");
    return sixth.on(() => sixth);
  }
)();
if (log.length) {
  (
    () => {
      const seventh = make("branch");
      return () => seventh;
    }
  )();
} else log.push("none");
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const make=name=>{log.push(name);return{on:listener=>log.push(typeof listener())}};(()=>{const first=make("closure");return()=>first})();(()=>{const second=make("called");return(()=>second)()})();!function(){const third=make("function");return function(){return third}()}();(()=>{const fourth=make("two"),fifth=make("names");return(()=>fourth===fifth)()})();(()=>{const sixth=make("listener");return sixth.on(()=>sixth)})();if(log.length){(()=>{const seventh=make("branch");return()=>seventh})()}else log.push("none");console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":{}}: code

```
const log=[],make=n=>(log.push(n),{on:n=>log.push(typeof n())});(n=>()=>n)(make(`closure`)),(n=>n)(make(`called`)),!(n=>n)(make(`function`)),((n,e)=>(n===e))(make(`two`),make(`names`)),(n=>n.on(()=>n))(make(`listener`)),log.length?(n=>()=>n)(make(`branch`)):log.push(`none`),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
const log=[],make=name=>(log.push(name),{on:listener=>log.push(typeof listener())});(first=>()=>first)(make(`closure`)),(second=>second)(make(`called`)),!(third=>third)(make(`function`)),((fourth,fifth)=>(fourth===fifth))(make(`two`),make(`names`)),(sixth=>sixth.on(()=>sixth))(make(`listener`)),log.length?(seventh=>()=>seventh)(make(`branch`)):log.push(`none`),console.log(log.join());
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":{}}: code

```
const log=[],make=n=>(log.push(n),{on:n=>log.push(typeof n())});{let n=make("closure")}{let n=make("called");n}{let n=make("function");n}{let n=make("two"),e=make("names");n===e}{let n=make("listener");n.on(()=>n)}if(log.length){let n=make("branch")}else log.push("none");console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// What a function called where it is written declares still runs, a closure it
// returns to nobody reading the name.
const log = [];
const make = (name) => {
	log.push(name);
	return { on: (listener) => log.push(typeof listener()) };
};
(() => {
	const first = make("closure");
	return () => first;
})();
(() => {
	const second = make("called");
	return (() => second)();
})();
!function () {
	const third = make("function");
	return (function () {
		return third;
	})();
}();
(() => {
	const fourth = make("two"), fifth = make("names");
	return (() => fourth === fifth)();
})();
(() => {
	const sixth = make("listener");
	return sixth.on(() => sixth);
})();
if (log.length) {
	(() => {
		const seventh = make("branch");
		return () => seventh;
	})();
} else log.push("none");
console.log(log.join());

```

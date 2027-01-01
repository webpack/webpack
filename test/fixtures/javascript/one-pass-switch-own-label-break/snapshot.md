## tokenizes: tokens

```
comment[0,74|2,74|0,2]// function[75,83] name[84,90] ([90,91] name[91,96] )[96,97] {[98,99] name[101,105] :[105,106] switch[107,113] ([114,115] name[115,120] )[120,121] {[122,123] case[126,130] num[131,132] :[132,133] name[137,144] .[144,145] name[145,148] ([148,149] string[149,157|150,156]="single" )[157,158] ;[158,159] break[163,168] name[169,173] ;[173,174] }[176,177] }[178,179] function[180,188] name[189,193] ([193,194] name[194,199] )[199,200] {[201,202] name[204,209] :[209,210] name[211,216] :[216,217] switch[218,224] ([225,226] name[226,231] )[231,232] {[233,234] case[237,241] num[242,243] :[243,244] break[248,253] name[254,259] ;[259,260] case[263,267] num[268,269] :[269,270] break[274,279] name[280,285] ;[285,286] }[288,289] return[291,297] string[298,304|299,303]="idle" ;[304,305] }[306,307] comment[308,369|310,369|308,310]// function[370,378] name[379,385] ([385,386] name[386,391] ,[391,392] name[393,397] )[397,398] {[399,400] name[402,406] :[406,407] switch[408,414] ([415,416] name[416,421] )[421,422] {[423,424] case[427,431] num[432,433] :[433,434] for[438,441] ([442,443] const[443,448] name[449,453] name[454,456] name[457,461] )[461,462] {[463,464] if[469,471] ([472,473] name[473,477] )[477,478] break[479,484] name[485,489] ;[489,490] name[495,502] .[502,503] name[503,506] ([506,507] string[507,513|508,512]="item" ,[513,514] name[515,519] )[519,520] ;[520,521] }[525,526] case[529,533] num[534,535] :[535,536] name[540,547] .[547,548] name[548,551] ([551,552] string[552,558|553,557]="fell" ,[558,559] name[560,565] )[565,566] ;[566,567] }[569,570] }[571,572] function[573,581] name[582,589] ([589,590] name[590,595] ,[595,596] name[597,601] )[601,602] {[603,604] name[606,610] :[610,611] switch[612,618] ([619,620] name[620,625] )[625,626] {[627,628] case[631,635] num[636,637] :[637,638] if[642,644] ([645,646] name[646,650] )[650,651] break[652,657] name[658,662] ;[662,663] name[667,674] .[674,675] name[675,678] ([678,679] string[679,688|680,687]="partial" )[688,689] ;[689,690] break[694,699] ;[699,700] default[703,710] :[710,711] name[715,722] .[722,723] name[723,726] ([726,727] string[727,736|728,735]="default" )[736,737] ;[737,738] }[740,741] }[742,743] name[744,750] ([750,751] num[751,752] )[752,753] ;[753,754] name[755,761] ([761,762] num[762,763] )[763,764] ;[764,765] name[766,773] .[773,774] name[774,777] ([777,778] name[778,782] ([782,783] num[783,784] )[784,785] )[785,786] ;[786,787] name[788,794] ([794,795] num[795,796] ,[796,797] [[798,799] num[799,800] ,[800,801] num[802,803] ][803,804] )[804,805] ;[805,806] name[807,813] ([813,814] num[814,815] ,[815,816] [[817,818] num[818,819] ][819,820] )[820,821] ;[821,822] name[823,830] ([830,831] num[831,832] ,[832,833] true[834,838] )[838,839] ;[839,840] name[841,848] ([848,849] num[849,850] ,[850,851] false[852,857] )[857,858] ;[858,859] name[860,867] ([867,868] num[868,869] )[869,870] ;[870,871] end=872
```

## parses: tree

```
Program[0,872] sourceType="module"
  body[0]: FunctionDeclaration[75,179]
    id: Identifier[84,90] name="single"
    params: Identifier[91,96] name="value"
    body: BlockStatement[98,179]
      body: LabeledStatement[101,177]
        label: Identifier[101,105] name="pick"
        body: SwitchStatement[107,177]
          discriminant: Identifier[115,120] name="value"
          cases: SwitchCase[126,174]
            test: Literal[131,132] value=1 raw="1"
            consequent[0]: ExpressionStatement[137,159]
              expression: CallExpression[137,158]
                callee: MemberExpression[137,148]
                  object: Identifier[137,144] name="console"
                  property: Identifier[145,148] name="log"
                arguments: Literal[149,157] value="single" raw="\"single\""
            consequent[1]: BreakStatement[163,174]
              label: Identifier[169,173] name="pick"
  body[1]: FunctionDeclaration[180,307]
    id: Identifier[189,193] name="idle"
    params: Identifier[194,199] name="value"
    body: BlockStatement[201,307]
      body[0]: LabeledStatement[204,289]
        label: Identifier[204,209] name="outer"
        body: LabeledStatement[211,289]
          label: Identifier[211,216] name="inner"
          body: SwitchStatement[218,289]
            discriminant: Identifier[226,231] name="value"
            cases[0]: SwitchCase[237,260]
              test: Literal[242,243] value=2 raw="2"
              consequent: BreakStatement[248,260]
                label: Identifier[254,259] name="inner"
            cases[1]: SwitchCase[263,286]
              test: Literal[268,269] value=1 raw="1"
              consequent: BreakStatement[274,286]
                label: Identifier[280,285] name="outer"
      body[1]: ReturnStatement[291,305]
        argument: Literal[298,304] value="idle" raw="\"idle\""
  body[2]: FunctionDeclaration[370,572]
    id: Identifier[379,385] name="looped"
    params[0]: Identifier[386,391] name="value"
    params[1]: Identifier[393,397] name="list"
    body: BlockStatement[399,572]
      body: LabeledStatement[402,570]
        label: Identifier[402,406] name="pick"
        body: SwitchStatement[408,570]
          discriminant: Identifier[416,421] name="value"
          cases[0]: SwitchCase[427,526]
            test: Literal[432,433] value=1 raw="1"
            consequent: ForOfStatement[438,526]
              left: VariableDeclaration[443,453] kind="const"
                declarations: VariableDeclarator[449,453]
                  id: Identifier[449,453] name="item"
              right: Identifier[457,461] name="list"
              body: BlockStatement[463,526]
                body[0]: IfStatement[469,490]
                  test: Identifier[473,477] name="item"
                  consequent: BreakStatement[479,490]
                    label: Identifier[485,489] name="pick"
                body[1]: ExpressionStatement[495,521]
                  expression: CallExpression[495,520]
                    callee: MemberExpression[495,506]
                      object: Identifier[495,502] name="console"
                      property: Identifier[503,506] name="log"
                    arguments[0]: Literal[507,513] value="item" raw="\"item\""
                    arguments[1]: Identifier[515,519] name="item"
          cases[1]: SwitchCase[529,567]
            test: Literal[534,535] value=2 raw="2"
            consequent: ExpressionStatement[540,567]
              expression: CallExpression[540,566]
                callee: MemberExpression[540,551]
                  object: Identifier[540,547] name="console"
                  property: Identifier[548,551] name="log"
                arguments[0]: Literal[552,558] value="fell" raw="\"fell\""
                arguments[1]: Identifier[560,565] name="value"
  body[3]: FunctionDeclaration[573,743]
    id: Identifier[582,589] name="partial"
    params[0]: Identifier[590,595] name="value"
    params[1]: Identifier[597,601] name="flag"
    body: BlockStatement[603,743]
      body: LabeledStatement[606,741]
        label: Identifier[606,610] name="pick"
        body: SwitchStatement[612,741]
          discriminant: Identifier[620,625] name="value"
          cases[0]: SwitchCase[631,700]
            test: Literal[636,637] value=1 raw="1"
            consequent[0]: IfStatement[642,663]
              test: Identifier[646,650] name="flag"
              consequent: BreakStatement[652,663]
                label: Identifier[658,662] name="pick"
            consequent[1]: ExpressionStatement[667,690]
              expression: CallExpression[667,689]
                callee: MemberExpression[667,678]
                  object: Identifier[667,674] name="console"
                  property: Identifier[675,678] name="log"
                arguments: Literal[679,688] value="partial" raw="\"partial\""
            consequent[2]: BreakStatement[694,700]
          cases[1]: SwitchCase[703,738]
            consequent: ExpressionStatement[715,738]
              expression: CallExpression[715,737]
                callee: MemberExpression[715,726]
                  object: Identifier[715,722] name="console"
                  property: Identifier[723,726] name="log"
                arguments: Literal[727,736] value="default" raw="\"default\""
  body[4]: ExpressionStatement[744,754]
    expression: CallExpression[744,753]
      callee: Identifier[744,750] name="single"
      arguments: Literal[751,752] value=1 raw="1"
  body[5]: ExpressionStatement[755,765]
    expression: CallExpression[755,764]
      callee: Identifier[755,761] name="single"
      arguments: Literal[762,763] value=2 raw="2"
  body[6]: ExpressionStatement[766,787]
    expression: CallExpression[766,786]
      callee: MemberExpression[766,777]
        object: Identifier[766,773] name="console"
        property: Identifier[774,777] name="log"
      arguments: CallExpression[778,785]
        callee: Identifier[778,782] name="idle"
        arguments: Literal[783,784] value=1 raw="1"
  body[7]: ExpressionStatement[788,806]
    expression: CallExpression[788,805]
      callee: Identifier[788,794] name="looped"
      arguments[0]: Literal[795,796] value=1 raw="1"
      arguments[1]: ArrayExpression[798,804]
        elements[0]: Literal[799,800] value=0 raw="0"
        elements[1]: Literal[802,803] value=1 raw="1"
  body[8]: ExpressionStatement[807,822]
    expression: CallExpression[807,821]
      callee: Identifier[807,813] name="looped"
      arguments[0]: Literal[814,815] value=1 raw="1"
      arguments[1]: ArrayExpression[817,820]
        elements: Literal[818,819] value=0 raw="0"
  body[9]: ExpressionStatement[823,840]
    expression: CallExpression[823,839]
      callee: Identifier[823,830] name="partial"
      arguments[0]: Literal[831,832] value=1 raw="1"
      arguments[1]: Literal[834,838] value=true raw="true"
  body[10]: ExpressionStatement[841,859]
    expression: CallExpression[841,858]
      callee: Identifier[841,848] name="partial"
      arguments[0]: Literal[849,850] value=1 raw="1"
      arguments[1]: Literal[852,857] value=false raw="false"
  body[11]: ExpressionStatement[860,871]
    expression: CallExpression[860,870]
      callee: Identifier[860,867] name="partial"
      arguments: Literal[868,869] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function single(value) {
  pick: switch (value) {
    case 1:
      console.log("single");
      break pick;
  }
}
function idle(value) {
  outer: inner: switch (value) {
    case 2:
      break inner;
    case 1:
      break outer;
  }
  return "idle";
}
function looped(value, list) {
  pick: switch (value) {
    case 1:
      for (const item of list) {
        if (item) break pick;
        console.log("item", item);
      }
    case 2:
      console.log("fell", value);
  }
}
function partial(value, flag) {
  pick: switch (value) {
    case 1:
      if (flag) break pick;
      console.log("partial");
      break;
    default:
      console.log("default");
  }
}
single(1);
single(2);
console.log(idle(1));
looped(1, [0, 1]);
looped(1, [0]);
partial(1, true);
partial(1, false);
partial(3);
```

## prints {"mode":"minify"}: code

```
function single(value){pick:switch(value){case 1:console.log("single");break pick}}function idle(value){outer:inner:switch(value){case 2:break inner;case 1:break outer}return"idle"}function looped(value,list){pick:switch(value){case 1:for(const item of list){if(item)break pick;console.log("item",item)}case 2:console.log("fell",value)}}function partial(value,flag){pick:switch(value){case 1:if(flag)break pick;console.log("partial");break;default:console.log("default")}}single(1);single(2);console.log(idle(1));looped(1,[0,1]);looped(1,[0]);partial(1,true);partial(1,false);partial(3);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function single(value){1===value&&console.log("single")}function idle(value){return"idle"}function looped(value,list){pick:switch(value){case 1:for(let item of list){if(item)break pick;console.log("item",item)}case 2:console.log("fell",value)}}function partial(value,flag){pick:switch(value){case 1:if(flag)break pick;console.log("partial");break;default:console.log("default")}}single(1);single(2);console.log(idle(1));looped(1,[0,1]);looped(1,[0]);partial(1,!0);partial(1,!1);partial(3);
```

## prints {"mode":"minify","compress":{}}: code

```
function single(l){l===1&&console.log("single")}function idle(l){return"idle"}function looped(l,e){l:switch(l){case 1:for(let l of e){if(l)break l;console.log("item",l)}case 2:console.log("fell",l)}}function partial(l,e){l:switch(l){case 1:if(e)break l;console.log("partial");break;default:console.log("default")}}single(1),single(2),console.log(idle(1)),looped(1,[0,1]),looped(1,[0]),partial(1,!0),partial(1,!1),partial(3);
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function single(value){1===value&&console.log("single")}function idle(value){return"idle"}function looped(value,list){pick:switch(value){case 1:for(let item of list){if(item)break pick;console.log("item",item)}case 2:console.log("fell",value)}}function partial(value,flag){pick:switch(value){case 1:if(flag)break pick;console.log("partial");break;default:console.log("default")}}single(1);single(2);console.log(idle(1));looped(1,[0,1]);looped(1,[0]);partial(1,!0);partial(1,!1);partial(3);
```

## prints {"mode":"copy"}: code

```
// A `break` naming the `switch`'s own label leaves it as one of no label.
function single(value) {
	pick: switch (value) {
		case 1:
			console.log("single");
			break pick;
	}
}
function idle(value) {
	outer: inner: switch (value) {
		case 2:
			break inner;
		case 1:
			break outer;
	}
	return "idle";
}
// Past a loop it leaves more than the loop: the label stays.
function looped(value, list) {
	pick: switch (value) {
		case 1:
			for (const item of list) {
				if (item) break pick;
				console.log("item", item);
			}
		case 2:
			console.log("fell", value);
	}
}
function partial(value, flag) {
	pick: switch (value) {
		case 1:
			if (flag) break pick;
			console.log("partial");
			break;
		default:
			console.log("default");
	}
}
single(1);
single(2);
console.log(idle(1));
looped(1, [0, 1]);
looped(1, [0]);
partial(1, true);
partial(1, false);
partial(3);

```

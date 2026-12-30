## tokenizes: tokens

```
comment[0,74|2,74|0,2]// export[75,81] function[82,90] name[91,96] ([96,97] name[97,101] ,[101,102] name[103,107] )[107,108] {[109,110] name[112,115] name[116,121] ;[121,122] for[124,127] ([128,129] ;[129,130] name[131,135] ([135,136] )[136,137] ;[137,138] )[139,140] {[141,142] if[145,147] ([148,149] !/~[149,150] name[150,154] ([154,155] num[155,156] )[156,157] )[157,158] break[159,164] ;[164,165] name[168,172] ([172,173] num[173,174] )[174,175] ;[175,176] }[178,179] while[181,186] ([187,188] true[188,192] )[192,193] {[194,195] name[198,203] =[204,205] name[206,210] ([210,211] num[211,212] )[212,213] ;[213,214] if[217,219] ([220,221] !/~[221,222] name[222,227] )[227,228] break[229,234] ;[234,235] name[238,242] ([242,243] name[243,248] )[248,249] ;[249,250] }[252,253] while[255,260] ([261,262] true[262,266] )[266,267] {[268,269] name[272,276] ([276,277] num[277,278] )[278,279] ;[279,280] if[283,285] ([286,287] name[287,292] ==/!=/===/!==[293,296] name[297,301] ([301,302] num[302,303] )[303,304] )[304,305] break[306,311] ;[311,312] else[315,319] name[320,324] ([324,325] num[325,326] )[326,327] ;[327,328] }[330,331] for[333,336] ([337,338] ;[338,339] ;[339,340] )[340,341] {[342,343] if[346,348] ([349,350] name[350,355] &&[356,358] name[359,363] ([363,364] num[364,365] )[365,366] )[366,367] name[368,372] ([372,373] num[373,374] )[374,375] ;[375,376] else[379,383] break[384,389] ;[389,390] }[392,393] return[395,401] name[402,407] ;[407,408] }[409,410] export[411,417] function[418,426] name[427,435] ([435,436] name[436,437] ,[437,438] name[439,442] )[442,443] {[444,445] if[447,449] ([450,451] name[451,452] )[452,453] {[454,455] switch[458,464] ([465,466] num[466,467] )[467,468] {[469,470] case[474,478] num[479,480] :[480,481] name[486,489] ([489,490] num[490,491] )[491,492] ;[492,493] }[496,497] }[499,500] else[501,505] ;[505,506] if[508,510] ([511,512] name[512,513] )[513,514] {[515,516] if[519,521] ([522,523] true[523,527] )[527,528] {[529,530] name[534,537] ([537,538] num[538,539] )[539,540] ;[540,541] name[545,548] ([548,549] num[549,550] )[550,551] ;[551,552] }[555,556] }[558,559] else[560,564] name[565,568] ([568,569] num[569,570] )[570,571] ;[571,572] switch[574,580] ([581,582] name[582,585] ([585,586] num[586,587] )[587,588] )[588,589] {[590,591] case[594,598] name[599,602] ([602,603] num[603,604] )[604,605] :[605,606] }[608,609] }[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: ExportNamedDeclaration[75,410]
    declaration: FunctionDeclaration[82,410]
      id: Identifier[91,96] name="loops"
      params[0]: Identifier[97,101] name="read"
      params[1]: Identifier[103,107] name="next"
      body: BlockStatement[109,410]
        body[0]: VariableDeclaration[112,122] kind="let"
          declarations: VariableDeclarator[116,121]
            id: Identifier[116,121] name="value"
        body[1]: ForStatement[124,179]
          test: CallExpression[131,137]
            callee: Identifier[131,135] name="next"
          body: BlockStatement[141,179]
            body[0]: IfStatement[145,165]
              test: UnaryExpression[149,157] prefix operator="!"
                argument: CallExpression[150,157]
                  callee: Identifier[150,154] name="read"
                  arguments: Literal[155,156] value=1 raw="1"
              consequent: BreakStatement[159,165]
            body[1]: ExpressionStatement[168,176]
              expression: CallExpression[168,175]
                callee: Identifier[168,172] name="next"
                arguments: Literal[173,174] value=2 raw="2"
        body[2]: WhileStatement[181,253]
          test: Literal[188,192] value=true raw="true"
          body: BlockStatement[194,253]
            body[0]: ExpressionStatement[198,214]
              expression: AssignmentExpression[198,213] operator="="
                left: Identifier[198,203] name="value"
                right: CallExpression[206,213]
                  callee: Identifier[206,210] name="read"
                  arguments: Literal[211,212] value=3 raw="3"
            body[1]: IfStatement[217,235]
              test: UnaryExpression[221,227] prefix operator="!"
                argument: Identifier[222,227] name="value"
              consequent: BreakStatement[229,235]
            body[2]: ExpressionStatement[238,250]
              expression: CallExpression[238,249]
                callee: Identifier[238,242] name="next"
                arguments: Identifier[243,248] name="value"
        body[3]: WhileStatement[255,331]
          test: Literal[262,266] value=true raw="true"
          body: BlockStatement[268,331]
            body[0]: ExpressionStatement[272,280]
              expression: CallExpression[272,279]
                callee: Identifier[272,276] name="next"
                arguments: Literal[277,278] value=4 raw="4"
            body[1]: IfStatement[283,328]
              test: BinaryExpression[287,304] operator="==="
                left: Identifier[287,292] name="value"
                right: CallExpression[297,304]
                  callee: Identifier[297,301] name="read"
                  arguments: Literal[302,303] value=5 raw="5"
              consequent: BreakStatement[306,312]
              alternate: ExpressionStatement[320,328]
                expression: CallExpression[320,327]
                  callee: Identifier[320,324] name="next"
                  arguments: Literal[325,326] value=6 raw="6"
        body[4]: ForStatement[333,393]
          body: BlockStatement[342,393]
            body: IfStatement[346,390]
              test: LogicalExpression[350,366] operator="&&"
                left: Identifier[350,355] name="value"
                right: CallExpression[359,366]
                  callee: Identifier[359,363] name="read"
                  arguments: Literal[364,365] value=7 raw="7"
              consequent: ExpressionStatement[368,376]
                expression: CallExpression[368,375]
                  callee: Identifier[368,372] name="next"
                  arguments: Literal[373,374] value=8 raw="8"
              alternate: BreakStatement[384,390]
        body[5]: ReturnStatement[395,408]
          argument: Identifier[402,407] name="value"
  body[1]: ExportNamedDeclaration[411,611]
    declaration: FunctionDeclaration[418,611]
      id: Identifier[427,435] name="branches"
      params[0]: Identifier[436,437] name="a"
      params[1]: Identifier[439,442] name="run"
      body: BlockStatement[444,611]
        body[0]: IfStatement[447,506]
          test: Identifier[451,452] name="a"
          consequent: BlockStatement[454,500]
            body: SwitchStatement[458,497]
              discriminant: Literal[466,467] value=1 raw="1"
              cases: SwitchCase[474,493]
                test: Literal[479,480] value=1 raw="1"
                consequent: ExpressionStatement[486,493]
                  expression: CallExpression[486,492]
                    callee: Identifier[486,489] name="run"
                    arguments: Literal[490,491] value=1 raw="1"
          alternate: EmptyStatement[505,506]
        body[1]: IfStatement[508,572]
          test: Identifier[512,513] name="a"
          consequent: BlockStatement[515,559]
            body: IfStatement[519,556]
              test: Literal[523,527] value=true raw="true"
              consequent: BlockStatement[529,556]
                body[0]: ExpressionStatement[534,541]
                  expression: CallExpression[534,540]
                    callee: Identifier[534,537] name="run"
                    arguments: Literal[538,539] value=2 raw="2"
                body[1]: ExpressionStatement[545,552]
                  expression: CallExpression[545,551]
                    callee: Identifier[545,548] name="run"
                    arguments: Literal[549,550] value=3 raw="3"
          alternate: ExpressionStatement[565,572]
            expression: CallExpression[565,571]
              callee: Identifier[565,568] name="run"
              arguments: Literal[569,570] value=4 raw="4"
        body[2]: SwitchStatement[574,609]
          discriminant: CallExpression[582,588]
            callee: Identifier[582,585] name="run"
            arguments: Literal[586,587] value=6 raw="6"
          cases: SwitchCase[594,606]
            test: CallExpression[599,605]
              callee: Identifier[599,602] name="run"
              arguments: Literal[603,604] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
export function loops(read, next) {
  let value;
  for (;next();) {
    if (!read(1)) break;
    next(2);
  }
  while (true) {
    value = read(3);
    if (!value) break;
    next(value);
  }
  while (true) {
    next(4);
    if (value === read(5)) break; else next(6);
  }
  for (;;) {
    if (value && read(7)) next(8); else break;
  }
  return value;
}
export function branches(a, run) {
  if (a) {
    switch (1) {
      case 1:
        run(1);
    }
  } else ;
  if (a) {
    if (true) {
      run(2);
      run(3);
    }
  } else run(4);
  switch (run(6)) {
    case run(7):
  }
}
```

## prints {"mode":"minify"}: code

```
export function loops(read,next){let value;for(;next();){if(!read(1))break;next(2)}while(true){value=read(3);if(!value)break;next(value)}while(true){next(4);if(value===read(5))break;else next(6)}for(;;){if(value&&read(7))next(8);else break}return value}export function branches(a,run){if(a){switch(1){case 1:run(1)}}else;if(a){if(true){run(2);run(3)}}else run(4);switch(run(6)){case run(7):}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
export function loops(read,next){let value;for(;next()&&read(1);)next(2);for(;value=read(3);)next(value);for(;next(4),value!==read(5);)next(6);for(;value&&read(7);)next(8);return value}export function branches(a,run){a&&run(1),a?(run(2),run(3)):run(4),run(6),run(7)}
```

## prints {"mode":"copy"}: code

```
// Known tests, folded switches and loop exits print as edits of the tree.
export function loops(read, next) {
	let value;
	for (; next(); ) {
		if (!read(1)) break;
		next(2);
	}
	while (true) {
		value = read(3);
		if (!value) break;
		next(value);
	}
	while (true) {
		next(4);
		if (value === read(5)) break;
		else next(6);
	}
	for (;;) {
		if (value && read(7)) next(8);
		else break;
	}
	return value;
}
export function branches(a, run) {
	if (a) {
		switch (1) {
			case 1:
				run(1);
		}
	} else;
	if (a) {
		if (true) {
			run(2);
			run(3);
		}
	} else run(4);
	switch (run(6)) {
		case run(7):
	}
}

```

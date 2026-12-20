## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,26] :[26,27] {[28,29] if[32,34] ([35,36] name[36,40] )[40,41] {[42,43] name[47,54] .[54,55] name[55,58] ([58,59] string[59,66|60,65]="first" ,[66,67] name[68,72] )[72,73] ;[73,74] break[78,83] name[84,88] ;[88,89] }[92,93] name[96,103] .[103,104] name[104,107] ([107,108] string[108,116|109,115]="second" ,[116,117] name[118,122] )[122,123] ;[123,124] }[126,127] name[129,136] .[136,137] name[137,140] ([140,141] string[141,148|142,147]="after" ,[148,149] name[150,154] )[154,155] ;[155,156] }[157,158] name[159,162] ([162,163] num[163,164] )[164,165] ;[165,166] name[167,170] ([170,171] num[171,172] )[172,173] ;[173,174] function[175,183] name[184,190] ([190,191] name[191,195] )[195,196] {[197,198] name[200,205] :[205,206] {[207,208] name[211,216] :[216,217] {[218,219] if[223,225] ([226,227] name[227,231] )[231,232] {[233,234] name[239,246] .[246,247] name[247,250] ([250,251] string[251,258|252,257]="inner" ,[258,259] name[260,264] )[264,265] ;[265,266] break[271,276] name[277,282] ;[282,283] }[287,288] name[292,299] .[299,300] name[300,303] ([303,304] string[304,310|305,309]="rest" ,[310,311] name[312,316] )[316,317] ;[317,318] }[321,322] name[325,332] .[332,333] name[333,336] ([336,337] string[337,349|338,348]="outer rest" ,[349,350] name[351,355] )[355,356] ;[356,357] }[359,360] }[361,362] name[363,369] ([369,370] num[370,371] )[371,372] ;[372,373] name[374,380] ([380,381] num[381,382] )[382,383] ;[383,384] end=385
```

## parses: tree

```
Program[0,385] sourceType="module"
  body[0]: FunctionDeclaration[0,158]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="flag"
    body: BlockStatement[19,158]
      body[0]: LabeledStatement[22,127]
        label: Identifier[22,26] name="done"
        body: BlockStatement[28,127]
          body[0]: IfStatement[32,93]
            test: Identifier[36,40] name="flag"
            consequent: BlockStatement[42,93]
              body[0]: ExpressionStatement[47,74]
                expression: CallExpression[47,73]
                  callee: MemberExpression[47,58]
                    object: Identifier[47,54] name="console"
                    property: Identifier[55,58] name="log"
                  arguments[0]: Literal[59,66] value="first" raw="\"first\""
                  arguments[1]: Identifier[68,72] name="flag"
              body[1]: BreakStatement[78,89]
                label: Identifier[84,88] name="done"
          body[1]: ExpressionStatement[96,124]
            expression: CallExpression[96,123]
              callee: MemberExpression[96,107]
                object: Identifier[96,103] name="console"
                property: Identifier[104,107] name="log"
              arguments[0]: Literal[108,116] value="second" raw="\"second\""
              arguments[1]: Identifier[118,122] name="flag"
      body[1]: ExpressionStatement[129,156]
        expression: CallExpression[129,155]
          callee: MemberExpression[129,140]
            object: Identifier[129,136] name="console"
            property: Identifier[137,140] name="log"
          arguments[0]: Literal[141,148] value="after" raw="\"after\""
          arguments[1]: Identifier[150,154] name="flag"
  body[1]: ExpressionStatement[159,166]
    expression: CallExpression[159,165]
      callee: Identifier[159,162] name="run"
      arguments: Literal[163,164] value=0 raw="0"
  body[2]: ExpressionStatement[167,174]
    expression: CallExpression[167,173]
      callee: Identifier[167,170] name="run"
      arguments: Literal[171,172] value=1 raw="1"
  body[3]: FunctionDeclaration[175,362]
    id: Identifier[184,190] name="nested"
    params: Identifier[191,195] name="flag"
    body: BlockStatement[197,362]
      body: LabeledStatement[200,360]
        label: Identifier[200,205] name="outer"
        body: BlockStatement[207,360]
          body[0]: LabeledStatement[211,322]
            label: Identifier[211,216] name="inner"
            body: BlockStatement[218,322]
              body[0]: IfStatement[223,288]
                test: Identifier[227,231] name="flag"
                consequent: BlockStatement[233,288]
                  body[0]: ExpressionStatement[239,266]
                    expression: CallExpression[239,265]
                      callee: MemberExpression[239,250]
                        object: Identifier[239,246] name="console"
                        property: Identifier[247,250] name="log"
                      arguments[0]: Literal[251,258] value="inner" raw="\"inner\""
                      arguments[1]: Identifier[260,264] name="flag"
                  body[1]: BreakStatement[271,283]
                    label: Identifier[277,282] name="outer"
              body[1]: ExpressionStatement[292,318]
                expression: CallExpression[292,317]
                  callee: MemberExpression[292,303]
                    object: Identifier[292,299] name="console"
                    property: Identifier[300,303] name="log"
                  arguments[0]: Literal[304,310] value="rest" raw="\"rest\""
                  arguments[1]: Identifier[312,316] name="flag"
          body[1]: ExpressionStatement[325,357]
            expression: CallExpression[325,356]
              callee: MemberExpression[325,336]
                object: Identifier[325,332] name="console"
                property: Identifier[333,336] name="log"
              arguments[0]: Literal[337,349] value="outer rest" raw="\"outer rest\""
              arguments[1]: Identifier[351,355] name="flag"
  body[4]: ExpressionStatement[363,373]
    expression: CallExpression[363,372]
      callee: Identifier[363,369] name="nested"
      arguments: Literal[370,371] value=0 raw="0"
  body[5]: ExpressionStatement[374,384]
    expression: CallExpression[374,383]
      callee: Identifier[374,380] name="nested"
      arguments: Literal[381,382] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function run(flag) {
  done: {
    if (flag) {
      console.log("first", flag);
      break done;
    }
    console.log("second", flag);
  }
  console.log("after", flag);
}
run(0);
run(1);
function nested(flag) {
  outer: {
    inner: {
      if (flag) {
        console.log("inner", flag);
        break outer;
      }
      console.log("rest", flag);
    }
    console.log("outer rest", flag);
  }
}
nested(0);
nested(1);
```

## prints {"mode":"minify"}: code

```
function run(flag){done:{if(flag){console.log("first",flag);break done}console.log("second",flag)}console.log("after",flag)}run(0);run(1);function nested(flag){outer:{inner:{if(flag){console.log("inner",flag);break outer}console.log("rest",flag)}console.log("outer rest",flag)}}nested(0);nested(1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(flag){flag?console.log("first",flag):console.log("second",flag);console.log("after",flag)}run(0),run(1);function nested(flag){outer:{if(flag){console.log("inner",flag);break outer}console.log("rest",flag),console.log("outer rest",flag)}}nested(0),nested(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(flag){flag?console.log("first",flag):console.log("second",flag);console.log("after",flag)}run(0),run(1);function nested(flag){outer:{if(flag){console.log("inner",flag);break outer}console.log("rest",flag),console.log("outer rest",flag)}}nested(0),nested(1);
```

## prints {"mode":"copy"}: code

```
function run(flag) {
	done: {
		if (flag) {
			console.log("first", flag);
			break done;
		}
		console.log("second", flag);
	}
	console.log("after", flag);
}
run(0);
run(1);
function nested(flag) {
	outer: {
		inner: {
			if (flag) {
				console.log("inner", flag);
				break outer;
			}
			console.log("rest", flag);
		}
		console.log("outer rest", flag);
	}
}
nested(0);
nested(1);

```

## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] function[11,19] name[20,24] ([24,25] name[25,30] )[30,31] {[32,33] switch[35,41] ([42,43] name[43,48] )[48,49] {[50,51] case[54,58] num[59,60] :[60,61] name[65,72] .[72,73] name[73,76] ([76,77] string[77,82|78,81]="one" )[82,83] ;[83,84] name[88,95] .[95,96] name[96,99] ([99,100] string[100,111|101,110]="still one" )[111,112] ;[112,113] break[117,122] ;[122,123] default[126,133] :[133,134] name[138,145] .[145,146] name[146,149] ([149,150] string[150,157|151,156]="other" )[157,158] ;[158,159] }[161,162] }[163,164] function[165,173] name[174,178] ([178,179] name[179,184] )[184,185] {[186,187] switch[189,195] ([196,197] name[197,202] )[202,203] {[204,205] default[208,215] :[215,216] name[220,225] =[226,227] num[228,229] ;[229,230] name[234,241] .[241,242] name[242,245] ([245,246] string[246,255|247,254]="default" ,[255,256] name[257,262] )[262,263] ;[263,264] break[268,273] ;[273,274] case[277,281] num[282,283] :[283,284] name[288,293] =[294,295] num[296,297] ;[297,298] name[302,309] .[309,310] name[310,313] ([313,314] string[314,319|315,318]="two" ,[319,320] name[321,326] )[326,327] ;[327,328] }[330,331] return[333,339] name[340,345] ;[345,346] }[347,348] name[349,353] ([353,354] num[354,355] )[355,356] ;[356,357] name[358,362] ([362,363] num[363,364] )[364,365] ;[365,366] name[367,374] .[374,375] name[375,378] ([378,379] name[379,383] ([383,384] num[384,385] )[385,386] ,[386,387] name[388,392] ([392,393] num[393,394] )[394,395] )[395,396] ;[396,397] end=398
```

## parses: tree

```
Program[0,398] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="state"
  body[1]: FunctionDeclaration[11,164]
    id: Identifier[20,24] name="pick"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,164]
      body: SwitchStatement[35,162]
        discriminant: Identifier[43,48] name="value"
        cases[0]: SwitchCase[54,123]
          test: Literal[59,60] value=1 raw="1"
          consequent[0]: ExpressionStatement[65,84]
            expression: CallExpression[65,83]
              callee: MemberExpression[65,76]
                object: Identifier[65,72] name="console"
                property: Identifier[73,76] name="log"
              arguments: Literal[77,82] value="one" raw="\"one\""
          consequent[1]: ExpressionStatement[88,113]
            expression: CallExpression[88,112]
              callee: MemberExpression[88,99]
                object: Identifier[88,95] name="console"
                property: Identifier[96,99] name="log"
              arguments: Literal[100,111] value="still one" raw="\"still one\""
          consequent[2]: BreakStatement[117,123]
        cases[1]: SwitchCase[126,159]
          consequent: ExpressionStatement[138,159]
            expression: CallExpression[138,158]
              callee: MemberExpression[138,149]
                object: Identifier[138,145] name="console"
                property: Identifier[146,149] name="log"
              arguments: Literal[150,157] value="other" raw="\"other\""
  body[2]: FunctionDeclaration[165,348]
    id: Identifier[174,178] name="both"
    params: Identifier[179,184] name="value"
    body: BlockStatement[186,348]
      body[0]: SwitchStatement[189,331]
        discriminant: Identifier[197,202] name="value"
        cases[0]: SwitchCase[208,274]
          consequent[0]: ExpressionStatement[220,230]
            expression: AssignmentExpression[220,229] operator="="
              left: Identifier[220,225] name="state"
              right: Literal[228,229] value=0 raw="0"
          consequent[1]: ExpressionStatement[234,264]
            expression: CallExpression[234,263]
              callee: MemberExpression[234,245]
                object: Identifier[234,241] name="console"
                property: Identifier[242,245] name="log"
              arguments[0]: Literal[246,255] value="default" raw="\"default\""
              arguments[1]: Identifier[257,262] name="state"
          consequent[2]: BreakStatement[268,274]
        cases[1]: SwitchCase[277,328]
          test: Literal[282,283] value=2 raw="2"
          consequent[0]: ExpressionStatement[288,298]
            expression: AssignmentExpression[288,297] operator="="
              left: Identifier[288,293] name="state"
              right: Literal[296,297] value=2 raw="2"
          consequent[1]: ExpressionStatement[302,328]
            expression: CallExpression[302,327]
              callee: MemberExpression[302,313]
                object: Identifier[302,309] name="console"
                property: Identifier[310,313] name="log"
              arguments[0]: Literal[314,319] value="two" raw="\"two\""
              arguments[1]: Identifier[321,326] name="state"
      body[1]: ReturnStatement[333,346]
        argument: Identifier[340,345] name="state"
  body[3]: ExpressionStatement[349,357]
    expression: CallExpression[349,356]
      callee: Identifier[349,353] name="pick"
      arguments: Literal[354,355] value=1 raw="1"
  body[4]: ExpressionStatement[358,366]
    expression: CallExpression[358,365]
      callee: Identifier[358,362] name="pick"
      arguments: Literal[363,364] value=2 raw="2"
  body[5]: ExpressionStatement[367,397]
    expression: CallExpression[367,396]
      callee: MemberExpression[367,378]
        object: Identifier[367,374] name="console"
        property: Identifier[375,378] name="log"
      arguments[0]: CallExpression[379,386]
        callee: Identifier[379,383] name="both"
        arguments: Literal[384,385] value=2 raw="2"
      arguments[1]: CallExpression[388,395]
        callee: Identifier[388,392] name="both"
        arguments: Literal[393,394] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var state;
function pick(value) {
  switch (value) {
    case 1:
      console.log("one");
      console.log("still one");
      break;
    default:
      console.log("other");
  }
}
function both(value) {
  switch (value) {
    default:
      state = 0;
      console.log("default", state);
      break;
    case 2:
      state = 2;
      console.log("two", state);
  }
  return state;
}
pick(1);
pick(2);
console.log(both(2), both(3));
```

## prints {"mode":"minify"}: code

```
var state;function pick(value){switch(value){case 1:console.log("one");console.log("still one");break;default:console.log("other")}}function both(value){switch(value){default:state=0;console.log("default",state);break;case 2:state=2;console.log("two",state)}return state}pick(1);pick(2);console.log(both(2),both(3));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var state;function pick(value){value===1?(console.log("one"),console.log("still one")):console.log("other")}function both(value){return value===2?(state=2,console.log("two",state)):(state=0,console.log("default",state)),state}pick(1),pick(2),console.log(both(2),both(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var state;function pick(value){value===1?(console.log("one"),console.log("still one")):console.log("other")}function both(value){return value===2?(state=2,console.log("two",state)):(state=0,console.log("default",state)),state}pick(1),pick(2),console.log(both(2),both(3));
```

## prints {"mode":"copy"}: code

```
var state;
function pick(value) {
	switch (value) {
		case 1:
			console.log("one");
			console.log("still one");
			break;
		default:
			console.log("other");
	}
}
function both(value) {
	switch (value) {
		default:
			state = 0;
			console.log("default", state);
			break;
		case 2:
			state = 2;
			console.log("two", state);
	}
	return state;
}
pick(1);
pick(2);
console.log(both(2), both(3));

```

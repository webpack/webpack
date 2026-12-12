## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] var[25,28] name[29,33] ,[33,34] name[35,40] ;[40,41] if[43,45] ([46,47] name[47,51] )[51,52] {[53,54] name[57,61] =[62,63] string[64,68|65,67]="on" ;[68,69] }[71,72] else[73,77] {[78,79] name[82,86] =[87,88] string[89,94|90,93]="off" ;[94,95] }[97,98] return[100,106] [[107,108] name[108,112] ,[112,113] name[114,119] ][119,120] ;[120,121] }[122,123] function[124,132] name[133,143] ([143,144] name[144,148] )[148,149] {[150,151] var[153,156] name[157,161] ,[161,162] name[163,168] ;[168,169] if[171,173] ([174,175] name[175,179] )[179,180] {[181,182] name[185,189] =[190,191] name[192,197] ;[197,198] }[200,201] else[202,206] {[207,208] name[211,215] =[216,217] string[218,223|219,222]="off" ;[223,224] }[226,227] return[229,235] [[236,237] name[237,241] ,[241,242] name[243,248] ][248,249] ;[249,250] }[251,252] function[253,261] name[262,274] ([274,275] name[275,279] )[279,280] {[281,282] var[284,287] name[288,293] ,[293,294] name[295,299] ;[299,300] if[302,304] ([305,306] name[306,310] )[310,311] {[312,313] name[316,320] =[321,322] name[323,328] ;[328,329] }[331,332] else[333,337] {[338,339] name[342,346] =[347,348] string[349,354|350,353]="off" ;[354,355] }[357,358] return[360,366] [[367,368] name[368,373] ,[373,374] name[375,379] ][379,380] ;[380,381] }[382,383] name[384,391] .[391,392] name[392,395] ([395,396] name[396,402] ([402,403] num[403,404] )[404,405] ,[405,406] name[407,413] ([413,414] num[414,415] )[415,416] ,[416,417] name[418,428] ([428,429] num[429,430] )[430,431] ,[431,432] name[433,445] ([445,446] num[446,447] )[447,448] ,[448,449] name[450,462] ([462,463] num[463,464] )[464,465] )[465,466] ;[466,467] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body[0]: FunctionDeclaration[0,123]
    id: Identifier[9,15] name="chosen"
    params: Identifier[16,20] name="flag"
    body: BlockStatement[22,123]
      body[0]: VariableDeclaration[25,41] kind="var"
        declarations[0]: VariableDeclarator[29,33]
          id: Identifier[29,33] name="kind"
        declarations[1]: VariableDeclarator[35,40]
          id: Identifier[35,40] name="other"
      body[1]: IfStatement[43,98]
        test: Identifier[47,51] name="flag"
        consequent: BlockStatement[53,72]
          body: ExpressionStatement[57,69]
            expression: AssignmentExpression[57,68] operator="="
              left: Identifier[57,61] name="kind"
              right: Literal[64,68] value="on" raw="\"on\""
        alternate: BlockStatement[78,98]
          body: ExpressionStatement[82,95]
            expression: AssignmentExpression[82,94] operator="="
              left: Identifier[82,86] name="kind"
              right: Literal[89,94] value="off" raw="\"off\""
      body[2]: ReturnStatement[100,121]
        argument: ArrayExpression[107,120]
          elements[0]: Identifier[108,112] name="kind"
          elements[1]: Identifier[114,119] name="other"
  body[1]: FunctionDeclaration[124,252]
    id: Identifier[133,143] name="readsLater"
    params: Identifier[144,148] name="flag"
    body: BlockStatement[150,252]
      body[0]: VariableDeclaration[153,169] kind="var"
        declarations[0]: VariableDeclarator[157,161]
          id: Identifier[157,161] name="kind"
        declarations[1]: VariableDeclarator[163,168]
          id: Identifier[163,168] name="other"
      body[1]: IfStatement[171,227]
        test: Identifier[175,179] name="flag"
        consequent: BlockStatement[181,201]
          body: ExpressionStatement[185,198]
            expression: AssignmentExpression[185,197] operator="="
              left: Identifier[185,189] name="kind"
              right: Identifier[192,197] name="other"
        alternate: BlockStatement[207,227]
          body: ExpressionStatement[211,224]
            expression: AssignmentExpression[211,223] operator="="
              left: Identifier[211,215] name="kind"
              right: Literal[218,223] value="off" raw="\"off\""
      body[2]: ReturnStatement[229,250]
        argument: ArrayExpression[236,249]
          elements[0]: Identifier[237,241] name="kind"
          elements[1]: Identifier[243,248] name="other"
  body[2]: FunctionDeclaration[253,383]
    id: Identifier[262,274] name="readsEarlier"
    params: Identifier[275,279] name="flag"
    body: BlockStatement[281,383]
      body[0]: VariableDeclaration[284,300] kind="var"
        declarations[0]: VariableDeclarator[288,293]
          id: Identifier[288,293] name="first"
        declarations[1]: VariableDeclarator[295,299]
          id: Identifier[295,299] name="kind"
      body[1]: IfStatement[302,358]
        test: Identifier[306,310] name="flag"
        consequent: BlockStatement[312,332]
          body: ExpressionStatement[316,329]
            expression: AssignmentExpression[316,328] operator="="
              left: Identifier[316,320] name="kind"
              right: Identifier[323,328] name="first"
        alternate: BlockStatement[338,358]
          body: ExpressionStatement[342,355]
            expression: AssignmentExpression[342,354] operator="="
              left: Identifier[342,346] name="kind"
              right: Literal[349,354] value="off" raw="\"off\""
      body[2]: ReturnStatement[360,381]
        argument: ArrayExpression[367,380]
          elements[0]: Identifier[368,373] name="first"
          elements[1]: Identifier[375,379] name="kind"
  body[3]: ExpressionStatement[384,467]
    expression: CallExpression[384,466]
      callee: MemberExpression[384,395]
        object: Identifier[384,391] name="console"
        property: Identifier[392,395] name="log"
      arguments[0]: CallExpression[396,405]
        callee: Identifier[396,402] name="chosen"
        arguments: Literal[403,404] value=1 raw="1"
      arguments[1]: CallExpression[407,416]
        callee: Identifier[407,413] name="chosen"
        arguments: Literal[414,415] value=0 raw="0"
      arguments[2]: CallExpression[418,431]
        callee: Identifier[418,428] name="readsLater"
        arguments: Literal[429,430] value=1 raw="1"
      arguments[3]: CallExpression[433,448]
        callee: Identifier[433,445] name="readsEarlier"
        arguments: Literal[446,447] value=1 raw="1"
      arguments[4]: CallExpression[450,465]
        callee: Identifier[450,462] name="readsEarlier"
        arguments: Literal[463,464] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function chosen(flag) {
  var kind, other;
  if (flag) {
    kind = "on";
  } else {
    kind = "off";
  }
  return [kind, other];
}
function readsLater(flag) {
  var kind, other;
  if (flag) {
    kind = other;
  } else {
    kind = "off";
  }
  return [kind, other];
}
function readsEarlier(flag) {
  var first, kind;
  if (flag) {
    kind = first;
  } else {
    kind = "off";
  }
  return [first, kind];
}
console.log(
  chosen(1),
  chosen(0),
  readsLater(1),
  readsEarlier(1),
  readsEarlier(0)
);
```

## prints {"mode":"minify"}: code

```
function chosen(flag){var kind,other;if(flag){kind="on"}else{kind="off"}return[kind,other]}function readsLater(flag){var kind,other;if(flag){kind=other}else{kind="off"}return[kind,other]}function readsEarlier(flag){var first,kind;if(flag){kind=first}else{kind="off"}return[first,kind]}console.log(chosen(1),chosen(0),readsLater(1),readsEarlier(1),readsEarlier(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function chosen(flag){return[flag?"on":"off",void 0]}function readsLater(flag){var other;return[flag?other:"off",other]}function readsEarlier(flag){var first;return[first,flag?first:"off"]}console.log(chosen(1),chosen(0),readsLater(1),readsEarlier(1),readsEarlier(0));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function chosen(flag){return[flag?`on`:`off`,void 0]}function readsLater(flag){var other;return[flag?other:`off`,other]}function readsEarlier(flag){var first;return[first,flag?first:`off`]}console.log(chosen(1),chosen(0),readsLater(1),readsEarlier(1),readsEarlier(0));
```

## prints {"mode":"copy"}: code

```
function chosen(flag) {
	var kind, other;
	if (flag) {
		kind = "on";
	} else {
		kind = "off";
	}
	return [kind, other];
}
function readsLater(flag) {
	var kind, other;
	if (flag) {
		kind = other;
	} else {
		kind = "off";
	}
	return [kind, other];
}
function readsEarlier(flag) {
	var first, kind;
	if (flag) {
		kind = first;
	} else {
		kind = "off";
	}
	return [first, kind];
}
console.log(chosen(1), chosen(0), readsLater(1), readsEarlier(1), readsEarlier(0));

```

## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] name[36,42] ([42,43] name[43,48] )[48,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] function[69,77] name[78,86] ([86,87] )[87,88] {[89,90] var[92,95] name[96,102] =[103,104] name[105,109] ([109,110] string[110,117|111,116]="first" )[117,118] ;[118,119] function[121,129] name[130,135] ([135,136] )[136,137] {[138,139] name[142,146] ([146,147] string[147,154|148,153]="inner" )[154,155] ;[155,156] return[159,165] void[166,170] name[171,177] ;[177,178] }[180,181] return[183,189] name[190,195] ([195,196] )[196,197] ;[197,198] }[199,200] name[201,205] ([205,206] name[206,214] ([214,215] )[215,216] )[216,217] ;[217,218] function[219,227] name[228,234] ([234,235] )[235,236] {[237,238] var[240,243] name[244,250] =[251,252] name[253,257] ([257,258] string[258,266|259,265]="second" )[266,267] ;[267,268] function[270,278] name[279,284] ([284,285] )[285,286] {[287,288] name[291,295] ([295,296] string[296,303|297,302]="inner" )[303,304] ;[304,305] return[308,314] void[315,319] name[320,326] ;[326,327] }[329,330] name[332,336] ([336,337] name[337,342] ([342,343] )[343,344] )[344,345] ;[345,346] }[347,348] name[349,355] ([355,356] )[356,357] ;[357,358] name[359,365] ([365,366] )[366,367] ;[367,368] function[369,377] name[378,383] ([383,384] )[384,385] {[386,387] var[389,392] name[393,399] =[400,401] name[402,406] ([406,407] string[407,414|408,413]="third" )[414,415] ;[415,416] function[418,426] name[427,432] ([432,433] )[433,434] {[435,436] return[439,445] void[446,450] name[451,457] ;[457,458] }[460,461] name[463,467] ([467,468] name[468,473] ([473,474] )[474,475] )[475,476] ;[476,477] }[478,479] name[480,485] ([485,486] )[486,487] ;[487,488] name[489,494] ([494,495] )[495,496] ;[496,497] function[498,506] name[507,511] ([511,512] )[512,513] {[514,515] var[517,520] name[521,527] =[528,529] name[530,534] ([534,535] string[535,543|536,542]="fourth" )[543,544] ,[544,545] name[548,553] =[554,555] num[556,557] ;[557,558] function[560,568] name[569,574] ([574,575] )[575,576] {[577,578] name[581,586] =[587,588] name[589,593] ([593,594] num[594,595] )[595,596] ;[596,597] return[600,606] void[607,611] name[612,618] ;[618,619] }[621,622] return[624,630] [[631,632] name[632,637] ([637,638] )[638,639] ,[639,640] name[641,646] ][646,647] ;[647,648] }[649,650] name[651,655] ([655,656] name[656,660] ([660,661] )[661,662] )[662,663] ;[663,664] name[665,669] ([669,670] name[670,674] ([674,675] )[675,676] )[676,677] ;[677,678] end=679
```

## parses: tree

```
Program[0,679] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,13] name="show"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,68]
      body[0]: ExpressionStatement[24,51]
        expression: CallExpression[24,50]
          callee: MemberExpression[24,35]
            object: Identifier[24,31] name="console"
            property: Identifier[32,35] name="log"
          arguments: CallExpression[36,49]
            callee: Identifier[36,42] name="String"
            arguments: Identifier[43,48] name="value"
      body[1]: ReturnStatement[53,66]
        argument: Identifier[60,65] name="value"
  body[1]: FunctionDeclaration[69,200]
    id: Identifier[78,86] name="returned"
    body: BlockStatement[89,200]
      body[0]: VariableDeclaration[92,119] kind="var"
        declarations: VariableDeclarator[96,118]
          id: Identifier[96,102] name="unread"
          init: CallExpression[105,118]
            callee: Identifier[105,109] name="show"
            arguments: Literal[110,117] value="first" raw="\"first\""
      body[1]: FunctionDeclaration[121,181]
        id: Identifier[130,135] name="inner"
        body: BlockStatement[138,181]
          body[0]: ExpressionStatement[142,156]
            expression: CallExpression[142,155]
              callee: Identifier[142,146] name="show"
              arguments: Literal[147,154] value="inner" raw="\"inner\""
          body[1]: ReturnStatement[159,178]
            argument: UnaryExpression[166,177] prefix operator="void"
              argument: Identifier[171,177] name="unread"
      body[2]: ReturnStatement[183,198]
        argument: CallExpression[190,197]
          callee: Identifier[190,195] name="inner"
  body[2]: ExpressionStatement[201,218]
    expression: CallExpression[201,217]
      callee: Identifier[201,205] name="show"
      arguments: CallExpression[206,216]
        callee: Identifier[206,214] name="returned"
  body[3]: FunctionDeclaration[219,348]
    id: Identifier[228,234] name="passed"
    body: BlockStatement[237,348]
      body[0]: VariableDeclaration[240,268] kind="var"
        declarations: VariableDeclarator[244,267]
          id: Identifier[244,250] name="unread"
          init: CallExpression[253,267]
            callee: Identifier[253,257] name="show"
            arguments: Literal[258,266] value="second" raw="\"second\""
      body[1]: FunctionDeclaration[270,330]
        id: Identifier[279,284] name="inner"
        body: BlockStatement[287,330]
          body[0]: ExpressionStatement[291,305]
            expression: CallExpression[291,304]
              callee: Identifier[291,295] name="show"
              arguments: Literal[296,303] value="inner" raw="\"inner\""
          body[1]: ReturnStatement[308,327]
            argument: UnaryExpression[315,326] prefix operator="void"
              argument: Identifier[320,326] name="unread"
      body[2]: ExpressionStatement[332,346]
        expression: CallExpression[332,345]
          callee: Identifier[332,336] name="show"
          arguments: CallExpression[337,344]
            callee: Identifier[337,342] name="inner"
  body[4]: ExpressionStatement[349,358]
    expression: CallExpression[349,357]
      callee: Identifier[349,355] name="passed"
  body[5]: ExpressionStatement[359,368]
    expression: CallExpression[359,367]
      callee: Identifier[359,365] name="passed"
  body[6]: FunctionDeclaration[369,479]
    id: Identifier[378,383] name="alone"
    body: BlockStatement[386,479]
      body[0]: VariableDeclaration[389,416] kind="var"
        declarations: VariableDeclarator[393,415]
          id: Identifier[393,399] name="unread"
          init: CallExpression[402,415]
            callee: Identifier[402,406] name="show"
            arguments: Literal[407,414] value="third" raw="\"third\""
      body[1]: FunctionDeclaration[418,461]
        id: Identifier[427,432] name="inner"
        body: BlockStatement[435,461]
          body: ReturnStatement[439,458]
            argument: UnaryExpression[446,457] prefix operator="void"
              argument: Identifier[451,457] name="unread"
      body[2]: ExpressionStatement[463,477]
        expression: CallExpression[463,476]
          callee: Identifier[463,467] name="show"
          arguments: CallExpression[468,475]
            callee: Identifier[468,473] name="inner"
  body[7]: ExpressionStatement[480,488]
    expression: CallExpression[480,487]
      callee: Identifier[480,485] name="alone"
  body[8]: ExpressionStatement[489,497]
    expression: CallExpression[489,496]
      callee: Identifier[489,494] name="alone"
  body[9]: FunctionDeclaration[498,650]
    id: Identifier[507,511] name="held"
    body: BlockStatement[514,650]
      body[0]: VariableDeclaration[517,558] kind="var"
        declarations[0]: VariableDeclarator[521,544]
          id: Identifier[521,527] name="unread"
          init: CallExpression[530,544]
            callee: Identifier[530,534] name="show"
            arguments: Literal[535,543] value="fourth" raw="\"fourth\""
        declarations[1]: VariableDeclarator[548,557]
          id: Identifier[548,553] name="count"
          init: Literal[556,557] value=1 raw="1"
      body[1]: FunctionDeclaration[560,622]
        id: Identifier[569,574] name="inner"
        body: BlockStatement[577,622]
          body[0]: ExpressionStatement[581,597]
            expression: AssignmentExpression[581,596] operator="="
              left: Identifier[581,586] name="count"
              right: CallExpression[589,596]
                callee: Identifier[589,593] name="show"
                arguments: Literal[594,595] value=2 raw="2"
          body[1]: ReturnStatement[600,619]
            argument: UnaryExpression[607,618] prefix operator="void"
              argument: Identifier[612,618] name="unread"
      body[2]: ReturnStatement[624,648]
        argument: ArrayExpression[631,647]
          elements[0]: CallExpression[632,639]
            callee: Identifier[632,637] name="inner"
          elements[1]: Identifier[641,646] name="count"
  body[10]: ExpressionStatement[651,664]
    expression: CallExpression[651,663]
      callee: Identifier[651,655] name="show"
      arguments: CallExpression[656,662]
        callee: Identifier[656,660] name="held"
  body[11]: ExpressionStatement[665,678]
    expression: CallExpression[665,677]
      callee: Identifier[665,669] name="show"
      arguments: CallExpression[670,676]
        callee: Identifier[670,674] name="held"
```

## prints {"mode":"beautify"}: code

```
function show(value) {
  console.log(String(value));
  return value;
}
function returned() {
  var unread = show("first");
  function inner() {
    show("inner");
    return void unread;
  }
  return inner();
}
show(returned());
function passed() {
  var unread = show("second");
  function inner() {
    show("inner");
    return void unread;
  }
  show(inner());
}
passed();
passed();
function alone() {
  var unread = show("third");
  function inner() {
    return void unread;
  }
  show(inner());
}
alone();
alone();
function held() {
  var unread = show("fourth"), count = 1;
  function inner() {
    count = show(2);
    return void unread;
  }
  return [inner(), count];
}
show(held());
show(held());
```

## prints {"mode":"minify"}: code

```
function show(value){console.log(String(value));return value}function returned(){var unread=show("first");function inner(){show("inner");return void unread}return inner()}show(returned());function passed(){var unread=show("second");function inner(){show("inner");return void unread}show(inner())}passed();passed();function alone(){var unread=show("third");function inner(){return void unread}show(inner())}alone();alone();function held(){var unread=show("fourth"),count=1;function inner(){count=show(2);return void unread}return[inner(),count]}show(held());show(held());
```

## prints {"mode":"minify","sourceType":"script","ecma":2020,"compress":{"passes":2,"ecma":2020},"mangle":false}: code

```
function show(value){return console.log(String(value)),value}function returned(){return show(`first`),show(`inner`),void 0}show(returned());function passed(){show(`second`),show((show(`inner`),void 0))}passed();passed();function alone(){show(`third`),show(void 0)}alone();alone();function held(){show(`fourth`);var count=1;return[(count=show(2),void 0),count]}show(held()),show(held());
```

## prints {"mode":"minify","sourceType":"script","ecma":5,"compress":{"passes":2,"ecma":5,"arrows":false},"mangle":true}: code

```
function show(n){return console.log(String(n)),n}function returned(){return show("first"),show("inner"),void 0}show(returned());function passed(){show("second"),show((show("inner"),void 0))}passed();passed();function alone(){show("third"),show(void 0)}alone();alone();function held(){show("fourth");var n=1;return[(n=show(2),void 0),n]}show(held()),show(held());
```

## prints {"mode":"copy"}: code

```
function show(value) {
	console.log(String(value));
	return value;
}
function returned() {
	var unread = show("first");
	function inner() {
		show("inner");
		return void unread;
	}
	return inner();
}
show(returned());
function passed() {
	var unread = show("second");
	function inner() {
		show("inner");
		return void unread;
	}
	show(inner());
}
passed();
passed();
function alone() {
	var unread = show("third");
	function inner() {
		return void unread;
	}
	show(inner());
}
alone();
alone();
function held() {
	var unread = show("fourth"),
		count = 1;
	function inner() {
		count = show(2);
		return void unread;
	}
	return [inner(), count];
}
show(held());
show(held());

```

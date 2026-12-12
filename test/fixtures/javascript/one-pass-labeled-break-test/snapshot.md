## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,24] ([24,25] )[25,26] {[27,28] return[30,36] name[37,38] ++/--[38,40] </>/<=/>=[41,42] num[43,44] ;[44,45] }[46,47] function[48,56] name[57,62] ([62,63] )[63,64] {[65,66] return[68,74] name[75,76] %[77,78] num[79,80] ==/!=/===/!==[81,84] num[85,86] ;[86,87] }[88,89] name[90,93] :[93,94] while[95,100] ([101,102] name[102,106] ([106,107] )[107,108] )[108,109] {[110,111] if[113,115] ([116,117] name[117,122] ([122,123] )[123,124] )[124,125] break[126,131] name[132,135] ;[135,136] name[138,145] .[145,146] name[146,149] ([149,150] string[150,153|151,152]="a" ,[153,154] name[155,156] )[156,157] ;[157,158] }[159,160] name[161,162] =[163,164] num[165,166] ;[166,167] name[168,172] :[172,173] while[174,179] ([180,181] name[181,185] ([185,186] )[186,187] )[187,188] {[189,190] if[192,194] ([195,196] name[196,201] ([201,202] )[202,203] )[203,204] name[205,212] .[212,213] name[213,216] ([216,217] string[217,220|218,219]="b" ,[220,221] name[222,223] )[223,224] ;[224,225] else[227,231] break[232,237] name[238,242] ;[242,243] name[245,252] .[252,253] name[253,256] ([256,257] string[257,260|258,259]="c" ,[260,261] name[262,263] )[263,264] ;[264,265] }[266,267] name[268,269] =[270,271] num[272,273] ;[273,274] name[275,282] :[282,283] for[284,287] ([288,289] var[289,292] name[293,294] =[295,296] num[297,298] ;[298,299] name[300,301] </>/<=/>=[302,303] num[304,305] ;[305,306] name[307,308] ++/--[308,310] )[310,311] {[312,313] if[315,317] ([318,319] name[319,320] </>/<=/>=[321,322] num[323,324] )[324,325] break[326,331] name[332,339] ;[339,340] else[342,346] name[347,354] .[354,355] name[355,358] ([358,359] string[359,362|360,361]="d" ,[362,363] name[364,365] )[365,366] ;[366,367] name[369,376] .[376,377] name[377,380] ([380,381] string[381,384|382,383]="e" )[384,385] ;[385,386] }[387,388] name[389,390] =[391,392] num[393,394] ;[394,395] name[396,401] :[401,402] for[403,406] ([407,408] ;[408,409] ;[409,410] )[410,411] {[412,413] for[415,418] ([419,420] ;[420,421] ;[421,422] )[422,423] {[424,425] if[428,430] ([431,432] name[432,433] ++/--[433,435] </>/<=/>=[436,437] num[438,439] )[439,440] break[441,446] name[447,452] ;[452,453] name[456,463] .[463,464] name[464,467] ([467,468] string[468,471|469,470]="f" ,[471,472] name[473,474] )[474,475] ;[475,476] }[478,479] }[480,481] name[482,483] =[484,485] num[486,487] ;[487,488] name[489,494] :[494,495] while[496,501] ([502,503] name[503,507] ([507,508] )[508,509] )[509,510] {[511,512] if[514,516] ([517,518] name[518,523] ([523,524] )[524,525] )[525,526] name[527,534] .[534,535] name[535,538] ([538,539] string[539,542|540,541]="g" ,[542,543] name[544,545] )[545,546] ;[546,547] else[549,553] break[554,559] ;[559,560] name[562,569] .[569,570] name[570,573] ([573,574] string[574,577|575,576]="h" ,[577,578] name[579,580] )[580,581] ;[581,582] }[583,584] end=585
```

## parses: tree

```
Program[0,585] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,47]
    id: Identifier[20,24] name="more"
    body: BlockStatement[27,47]
      body: ReturnStatement[30,45]
        argument: BinaryExpression[37,44] operator="<"
          left: UpdateExpression[37,40] operator="++"
            argument: Identifier[37,38] name="n"
          right: Literal[43,44] value=6 raw="6"
  body[2]: FunctionDeclaration[48,89]
    id: Identifier[57,62] name="third"
    body: BlockStatement[65,89]
      body: ReturnStatement[68,87]
        argument: BinaryExpression[75,86] operator="==="
          left: BinaryExpression[75,80] operator="%"
            left: Identifier[75,76] name="n"
            right: Literal[79,80] value=3 raw="3"
          right: Literal[85,86] value=0 raw="0"
  body[3]: LabeledStatement[90,160]
    label: Identifier[90,93] name="out"
    body: WhileStatement[95,160]
      test: CallExpression[102,108]
        callee: Identifier[102,106] name="more"
      body: BlockStatement[110,160]
        body[0]: IfStatement[113,136]
          test: CallExpression[117,124]
            callee: Identifier[117,122] name="third"
          consequent: BreakStatement[126,136]
            label: Identifier[132,135] name="out"
        body[1]: ExpressionStatement[138,158]
          expression: CallExpression[138,157]
            callee: MemberExpression[138,149]
              object: Identifier[138,145] name="console"
              property: Identifier[146,149] name="log"
            arguments[0]: Literal[150,153] value="a" raw="\"a\""
            arguments[1]: Identifier[155,156] name="n"
  body[4]: ExpressionStatement[161,167]
    expression: AssignmentExpression[161,166] operator="="
      left: Identifier[161,162] name="n"
      right: Literal[165,166] value=0 raw="0"
  body[5]: LabeledStatement[168,267]
    label: Identifier[168,172] name="kept"
    body: WhileStatement[174,267]
      test: CallExpression[181,187]
        callee: Identifier[181,185] name="more"
      body: BlockStatement[189,267]
        body[0]: IfStatement[192,243]
          test: CallExpression[196,203]
            callee: Identifier[196,201] name="third"
          consequent: ExpressionStatement[205,225]
            expression: CallExpression[205,224]
              callee: MemberExpression[205,216]
                object: Identifier[205,212] name="console"
                property: Identifier[213,216] name="log"
              arguments[0]: Literal[217,220] value="b" raw="\"b\""
              arguments[1]: Identifier[222,223] name="n"
          alternate: BreakStatement[232,243]
            label: Identifier[238,242] name="kept"
        body[1]: ExpressionStatement[245,265]
          expression: CallExpression[245,264]
            callee: MemberExpression[245,256]
              object: Identifier[245,252] name="console"
              property: Identifier[253,256] name="log"
            arguments[0]: Literal[257,260] value="c" raw="\"c\""
            arguments[1]: Identifier[262,263] name="n"
  body[6]: ExpressionStatement[268,274]
    expression: AssignmentExpression[268,273] operator="="
      left: Identifier[268,269] name="n"
      right: Literal[272,273] value=0 raw="0"
  body[7]: LabeledStatement[275,388]
    label: Identifier[275,282] name="counted"
    body: ForStatement[284,388]
      init: VariableDeclaration[289,298] kind="var"
        declarations: VariableDeclarator[293,298]
          id: Identifier[293,294] name="i"
          init: Literal[297,298] value=0 raw="0"
      test: BinaryExpression[300,305] operator="<"
        left: Identifier[300,301] name="i"
        right: Literal[304,305] value=9 raw="9"
      update: UpdateExpression[307,310] operator="++"
        argument: Identifier[307,308] name="i"
      body: BlockStatement[312,388]
        body[0]: IfStatement[315,367]
          test: BinaryExpression[319,324] operator=">"
            left: Identifier[319,320] name="i"
            right: Literal[323,324] value=3 raw="3"
          consequent: BreakStatement[326,340]
            label: Identifier[332,339] name="counted"
          alternate: ExpressionStatement[347,367]
            expression: CallExpression[347,366]
              callee: MemberExpression[347,358]
                object: Identifier[347,354] name="console"
                property: Identifier[355,358] name="log"
              arguments[0]: Literal[359,362] value="d" raw="\"d\""
              arguments[1]: Identifier[364,365] name="i"
        body[1]: ExpressionStatement[369,386]
          expression: CallExpression[369,385]
            callee: MemberExpression[369,380]
              object: Identifier[369,376] name="console"
              property: Identifier[377,380] name="log"
            arguments: Literal[381,384] value="e" raw="\"e\""
  body[8]: ExpressionStatement[389,395]
    expression: AssignmentExpression[389,394] operator="="
      left: Identifier[389,390] name="n"
      right: Literal[393,394] value=0 raw="0"
  body[9]: LabeledStatement[396,481]
    label: Identifier[396,401] name="outer"
    body: ForStatement[403,481]
      body: BlockStatement[412,481]
        body: ForStatement[415,479]
          body: BlockStatement[424,479]
            body[0]: IfStatement[428,453]
              test: BinaryExpression[432,439] operator=">"
                left: UpdateExpression[432,435] operator="++"
                  argument: Identifier[432,433] name="n"
                right: Literal[438,439] value=2 raw="2"
              consequent: BreakStatement[441,453]
                label: Identifier[447,452] name="outer"
            body[1]: ExpressionStatement[456,476]
              expression: CallExpression[456,475]
                callee: MemberExpression[456,467]
                  object: Identifier[456,463] name="console"
                  property: Identifier[464,467] name="log"
                arguments[0]: Literal[468,471] value="f" raw="\"f\""
                arguments[1]: Identifier[473,474] name="n"
  body[10]: ExpressionStatement[482,488]
    expression: AssignmentExpression[482,487] operator="="
      left: Identifier[482,483] name="n"
      right: Literal[486,487] value=0 raw="0"
  body[11]: LabeledStatement[489,584]
    label: Identifier[489,494] name="plain"
    body: WhileStatement[496,584]
      test: CallExpression[503,509]
        callee: Identifier[503,507] name="more"
      body: BlockStatement[511,584]
        body[0]: IfStatement[514,560]
          test: CallExpression[518,525]
            callee: Identifier[518,523] name="third"
          consequent: ExpressionStatement[527,547]
            expression: CallExpression[527,546]
              callee: MemberExpression[527,538]
                object: Identifier[527,534] name="console"
                property: Identifier[535,538] name="log"
              arguments[0]: Literal[539,542] value="g" raw="\"g\""
              arguments[1]: Identifier[544,545] name="n"
          alternate: BreakStatement[554,560]
        body[1]: ExpressionStatement[562,582]
          expression: CallExpression[562,581]
            callee: MemberExpression[562,573]
              object: Identifier[562,569] name="console"
              property: Identifier[570,573] name="log"
            arguments[0]: Literal[574,577] value="h" raw="\"h\""
            arguments[1]: Identifier[579,580] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function more() {
  return n++ < 6;
}
function third() {
  return n % 3 === 0;
}
out: while (more()) {
  if (third()) break out;
  console.log("a", n);
}
n = 0;
kept: while (more()) {
  if (third()) console.log("b", n); else break kept;
  console.log("c", n);
}
n = 0;
counted: for (var i = 0; i < 9; i++) {
  if (i > 3) break counted; else console.log("d", i);
  console.log("e");
}
n = 0;
outer: for (;;) {
  for (;;) {
    if (n++ > 2) break outer;
    console.log("f", n);
  }
}
n = 0;
plain: while (more()) {
  if (third()) console.log("g", n); else break;
  console.log("h", n);
}
```

## prints {"mode":"minify"}: code

```
var n=0;function more(){return n++<6}function third(){return n%3===0}out:while(more()){if(third())break out;console.log("a",n)}n=0;kept:while(more()){if(third())console.log("b",n);else break kept;console.log("c",n)}n=0;counted:for(var i=0;i<9;i++){if(i>3)break counted;else console.log("d",i);console.log("e")}n=0;outer:for(;;){for(;;){if(n++>2)break outer;console.log("f",n)}}n=0;plain:while(more()){if(third())console.log("g",n);else break;console.log("h",n)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var n=0;function more(){return n++<6}function third(){return n%3==0}while(more()&&!third())console.log("a",n);n=0;while(more()&&third())console.log("b",n),console.log("c",n);n=0;for(var i=0;i<9&&!(i>3);i++)console.log("d",i),console.log("e");n=0;outer:for(;;)for(;;){if(n++>2)break outer;console.log("f",n)}n=0;while(more()&&third())console.log("g",n),console.log("h",n);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function more(){return n++<6}function third(){return n%3==0}while(more()&&!third())console.log("a",n);n=0;while(more()&&third())console.log("b",n),console.log("c",n);n=0;for(var i=0;i<9&&!(i>3);i++)console.log("d",i),console.log("e");n=0;outer:for(;;)for(;;){if(n++>2)break outer;console.log("f",n)}n=0;while(more()&&third())console.log("g",n),console.log("h",n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function more() {
	return n++ < 6;
}
function third() {
	return n % 3 === 0;
}
out: while (more()) {
	if (third()) break out;
	console.log("a", n);
}
n = 0;
kept: while (more()) {
	if (third()) console.log("b", n);
	else break kept;
	console.log("c", n);
}
n = 0;
counted: for (var i = 0; i < 9; i++) {
	if (i > 3) break counted;
	else console.log("d", i);
	console.log("e");
}
n = 0;
outer: for (;;) {
	for (;;) {
		if (n++ > 2) break outer;
		console.log("f", n);
	}
}
n = 0;
plain: while (more()) {
	if (third()) console.log("g", n);
	else break;
	console.log("h", n);
}

```

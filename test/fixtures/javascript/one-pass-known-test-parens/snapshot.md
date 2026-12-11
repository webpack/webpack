## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,27] .[27,28] name[28,31] ([31,32] string[32,39|33,38]="first" )[39,40] ;[40,41] }[42,43] function[44,52] name[53,59] ([59,60] )[60,61] {[62,63] name[65,72] .[72,73] name[73,76] ([76,77] string[77,85|78,84]="second" )[85,86] ;[86,87] }[88,89] function[90,98] name[99,104] ([104,105] )[105,106] {[107,108] name[110,117] .[117,118] name[118,121] ([121,122] string[122,129|123,128]="third" )[129,130] ;[130,131] }[132,133] if[134,136] ([137,138] ([138,139] name[139,144] ([144,145] )[145,146] ,[146,147] num[148,149] )[149,150] )[150,151] name[152,159] .[159,160] name[160,163] ([163,164] string[164,170|165,169]="then" )[170,171] ;[171,172] if[173,175] ([176,177] ([177,178] name[178,184] ([184,185] )[185,186] ,[186,187] num[188,189] )[189,190] ||[191,193] name[194,195] )[195,196] name[197,204] .[204,205] name[205,208] ([208,209] string[209,215|210,214]="then" )[215,216] ;[216,217] if[218,220] ([221,222] ([222,223] name[223,228] ([228,229] )[229,230] ,[230,231] num[232,233] )[233,234] )[234,235] name[236,243] .[243,244] name[244,247] ([247,248] string[248,254|249,253]="then" )[254,255] ;[255,256] else[257,261] name[262,269] .[269,270] name[270,273] ([273,274] string[274,280|275,279]="else" )[280,281] ;[281,282] function[283,291] name[292,298] ([298,299] )[299,300] {[301,302] name[304,307] ([307,308] )[308,309] ;[309,310] }[311,312] function[313,321] name[322,325] ([325,326] )[326,327] {[328,329] name[331,338] .[338,339] name[339,342] ([342,343] string[343,348|344,347]="foo" )[348,349] ;[349,350] }[351,352] if[353,355] ([356,357] ([357,358] name[358,364] ([364,365] )[365,366] ,[366,367] num[368,369] )[369,370] )[370,371] name[372,379] .[379,380] name[380,383] ([383,384] string[384,390|385,389]="then" )[390,391] ;[391,392] if[393,395] ([396,397] ([397,398] name[398,404] ([404,405] )[405,406] ,[406,407] num[408,409] )[409,410] )[410,411] name[412,419] .[419,420] name[420,423] ([423,424] string[424,431|425,430]="again" )[431,432] ;[432,433] end=434
```

## parses: tree

```
Program[0,434] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,43]
      body: ExpressionStatement[20,41]
        expression: CallExpression[20,40]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments: Literal[32,39] value="first" raw="\"first\""
  body[1]: FunctionDeclaration[44,89]
    id: Identifier[53,59] name="second"
    body: BlockStatement[62,89]
      body: ExpressionStatement[65,87]
        expression: CallExpression[65,86]
          callee: MemberExpression[65,76]
            object: Identifier[65,72] name="console"
            property: Identifier[73,76] name="log"
          arguments: Literal[77,85] value="second" raw="\"second\""
  body[2]: FunctionDeclaration[90,133]
    id: Identifier[99,104] name="third"
    body: BlockStatement[107,133]
      body: ExpressionStatement[110,131]
        expression: CallExpression[110,130]
          callee: MemberExpression[110,121]
            object: Identifier[110,117] name="console"
            property: Identifier[118,121] name="log"
          arguments: Literal[122,129] value="third" raw="\"third\""
  body[3]: IfStatement[134,172]
    test: SequenceExpression[139,149]
      expressions[0]: CallExpression[139,146]
        callee: Identifier[139,144] name="first"
      expressions[1]: Literal[148,149] value=1 raw="1"
    consequent: ExpressionStatement[152,172]
      expression: CallExpression[152,171]
        callee: MemberExpression[152,163]
          object: Identifier[152,159] name="console"
          property: Identifier[160,163] name="log"
        arguments: Literal[164,170] value="then" raw="\"then\""
  body[4]: IfStatement[173,217]
    test: LogicalExpression[177,195] operator="||"
      left: SequenceExpression[178,189]
        expressions[0]: CallExpression[178,186]
          callee: Identifier[178,184] name="second"
        expressions[1]: Literal[188,189] value=1 raw="1"
      right: Identifier[194,195] name="x"
    consequent: ExpressionStatement[197,217]
      expression: CallExpression[197,216]
        callee: MemberExpression[197,208]
          object: Identifier[197,204] name="console"
          property: Identifier[205,208] name="log"
        arguments: Literal[209,215] value="then" raw="\"then\""
  body[5]: IfStatement[218,282]
    test: SequenceExpression[223,233]
      expressions[0]: CallExpression[223,230]
        callee: Identifier[223,228] name="third"
      expressions[1]: Literal[232,233] value=0 raw="0"
    consequent: ExpressionStatement[236,256]
      expression: CallExpression[236,255]
        callee: MemberExpression[236,247]
          object: Identifier[236,243] name="console"
          property: Identifier[244,247] name="log"
        arguments: Literal[248,254] value="then" raw="\"then\""
    alternate: ExpressionStatement[262,282]
      expression: CallExpression[262,281]
        callee: MemberExpression[262,273]
          object: Identifier[262,269] name="console"
          property: Identifier[270,273] name="log"
        arguments: Literal[274,280] value="else" raw="\"else\""
  body[6]: FunctionDeclaration[283,312]
    id: Identifier[292,298] name="fourth"
    body: BlockStatement[301,312]
      body: ExpressionStatement[304,310]
        expression: CallExpression[304,309]
          callee: Identifier[304,307] name="foo"
  body[7]: FunctionDeclaration[313,352]
    id: Identifier[322,325] name="foo"
    body: BlockStatement[328,352]
      body: ExpressionStatement[331,350]
        expression: CallExpression[331,349]
          callee: MemberExpression[331,342]
            object: Identifier[331,338] name="console"
            property: Identifier[339,342] name="log"
          arguments: Literal[343,348] value="foo" raw="\"foo\""
  body[8]: IfStatement[353,392]
    test: SequenceExpression[358,369]
      expressions[0]: CallExpression[358,366]
        callee: Identifier[358,364] name="fourth"
      expressions[1]: Literal[368,369] value=1 raw="1"
    consequent: ExpressionStatement[372,392]
      expression: CallExpression[372,391]
        callee: MemberExpression[372,383]
          object: Identifier[372,379] name="console"
          property: Identifier[380,383] name="log"
        arguments: Literal[384,390] value="then" raw="\"then\""
  body[9]: IfStatement[393,433]
    test: SequenceExpression[398,409]
      expressions[0]: CallExpression[398,406]
        callee: Identifier[398,404] name="fourth"
      expressions[1]: Literal[408,409] value=1 raw="1"
    consequent: ExpressionStatement[412,433]
      expression: CallExpression[412,432]
        callee: MemberExpression[412,423]
          object: Identifier[412,419] name="console"
          property: Identifier[420,423] name="log"
        arguments: Literal[424,431] value="again" raw="\"again\""
```

## prints {"mode":"beautify"}: code

```
function first() {
  console.log("first");
}
function second() {
  console.log("second");
}
function third() {
  console.log("third");
}
if (first(), 1) console.log("then");
if ((second(), 1) || x) console.log("then");
if (third(), 0) console.log("then"); else console.log("else");
function fourth() {
  foo();
}
function foo() {
  console.log("foo");
}
if (fourth(), 1) console.log("then");
if (fourth(), 1) console.log("again");
```

## prints {"mode":"minify"}: code

```
function first(){console.log("first")}function second(){console.log("second")}function third(){console.log("third")}if(first(),1)console.log("then");if((second(),1)||x)console.log("then");if(third(),0)console.log("then");else console.log("else");function fourth(){foo()}function foo(){console.log("foo")}if(fourth(),1)console.log("then");if(fourth(),1)console.log("again");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("first"),console.log("then"),console.log("second"),console.log("then"),console.log("third"),console.log("else");function fourth(){console.log("foo")}fourth(),console.log("then"),fourth(),console.log("again");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function first(){console.log("first")}function second(){console.log("second")}function third(){console.log("third")}first(),console.log("then"),second(),console.log("then"),third(),console.log("else");function fourth(){foo()}function foo(){console.log("foo")}fourth(),console.log("then"),fourth(),console.log("again");
```

## prints {"mode":"copy"}: code

```
function first() {
	console.log("first");
}
function second() {
	console.log("second");
}
function third() {
	console.log("third");
}
if ((first(), 1)) console.log("then");
if ((second(), 1) || x) console.log("then");
if ((third(), 0)) console.log("then");
else console.log("else");
function fourth() {
	foo();
}
function foo() {
	console.log("foo");
}
if ((fourth(), 1)) console.log("then");
if ((fourth(), 1)) console.log("again");

```

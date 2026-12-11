## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[12,13] =[14,15] num[16,17] ;[17,18] name[19,20] ++/--[20,22] ,[22,23] name[24,25] ++/--[25,27] ;[27,28] name[29,36] .[36,37] name[37,40] ([40,41] name[41,42] ,[42,43] name[44,45] )[45,46] ;[46,47] var[48,51] name[52,53] =[54,55] string[56,59|57,58]="x" ;[59,60] ([61,62] name[62,63] _=[64,66] num[67,68] )[68,69] ,[69,70] ([71,72] name[72,73] _=[74,76] string[77,80|78,79]="y" )[80,81] ;[81,82] name[83,90] .[90,91] name[91,94] ([94,95] name[95,96] )[96,97] ;[97,98] var[99,102] name[103,104] =[105,106] num[107,108] ;[108,109] ([110,111] name[111,112] _=[113,116] num[117,118] )[118,119] ,[119,120] name[121,122] ++/--[122,124] ;[124,125] name[126,133] .[133,134] name[134,137] ([137,138] name[138,139] )[139,140] ;[140,141] function[142,150] *[150,151] name[152,157] ([157,158] )[158,159] {[160,161] var[163,166] name[167,168] =[169,170] num[171,172] ;[172,173] name[175,176] ++/--[176,178] ,[178,179] name[180,185] name[186,187] ,[187,188] name[189,190] ++/--[190,192] ;[192,193] name[195,202] .[202,203] name[203,206] ([206,207] name[207,208] )[208,209] ;[209,210] }[211,212] for[213,216] ([217,218] var[218,221] name[222,223] name[224,226] name[227,232] ([232,233] )[233,234] )[234,235] name[236,243] .[243,244] name[244,247] ([247,248] name[248,249] )[249,250] ;[250,251] var[252,255] name[256,257] =[258,259] {[260,261] name[263,270] :[270,271] function[272,280] ([281,282] )[282,283] {[284,285] name[288,295] .[295,296] name[296,299] ([299,300] string[300,309|301,308]="valueOf" )[309,310] ;[310,311] return[314,320] num[321,322] ;[322,323] }[325,326] }[327,328] ;[328,329] var[330,333] name[334,335] =[336,337] name[338,339] ;[339,340] name[341,342] ++/--[342,344] ,[344,345] name[346,347] ++/--[347,349] ;[349,350] name[351,358] .[358,359] name[359,362] ([362,363] name[363,364] )[364,365] ;[365,366] var[367,370] name[371,372] =[373,374] num[375,376] ;[376,377] function[378,386] name[387,391] ([391,392] )[392,393] {[394,395] name[397,404] .[404,405] name[405,408] ([408,409] string[409,415|410,414]="read" ,[415,416] name[417,418] )[418,419] ;[419,420] }[421,422] name[423,424] ++/--[424,426] ,[426,427] name[428,432] ([432,433] )[433,434] ;[434,435] name[436,443] .[443,444] name[444,447] ([447,448] name[448,449] )[449,450] ;[450,451] name[452,456] ([456,457] )[457,458] ;[458,459] end=460
```

## parses: tree

```
Program[0,460] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[12,17]
      id: Identifier[12,13] name="b"
      init: Literal[16,17] value=2 raw="2"
  body[1]: ExpressionStatement[19,28]
    expression: SequenceExpression[19,27]
      expressions[0]: UpdateExpression[19,22] operator="--"
        argument: Identifier[19,20] name="a"
      expressions[1]: UpdateExpression[24,27] operator="++"
        argument: Identifier[24,25] name="b"
  body[2]: ExpressionStatement[29,47]
    expression: CallExpression[29,46]
      callee: MemberExpression[29,40]
        object: Identifier[29,36] name="console"
        property: Identifier[37,40] name="log"
      arguments[0]: Identifier[41,42] name="a"
      arguments[1]: Identifier[44,45] name="b"
  body[3]: VariableDeclaration[48,60] kind="var"
    declarations: VariableDeclarator[52,59]
      id: Identifier[52,53] name="s"
      init: Literal[56,59] value="x" raw="\"x\""
  body[4]: ExpressionStatement[61,82]
    expression: SequenceExpression[61,81]
      expressions[0]: AssignmentExpression[62,68] operator="+="
        left: Identifier[62,63] name="s"
        right: Literal[67,68] value=1 raw="1"
      expressions[1]: AssignmentExpression[72,80] operator="+="
        left: Identifier[72,73] name="s"
        right: Literal[77,80] value="y" raw="\"y\""
  body[5]: ExpressionStatement[83,98]
    expression: CallExpression[83,97]
      callee: MemberExpression[83,94]
        object: Identifier[83,90] name="console"
        property: Identifier[91,94] name="log"
      arguments: Identifier[95,96] name="s"
  body[6]: VariableDeclaration[99,109] kind="var"
    declarations: VariableDeclarator[103,108]
      id: Identifier[103,104] name="n"
      init: Literal[107,108] value=1 raw="1"
  body[7]: ExpressionStatement[110,125]
    expression: SequenceExpression[110,124]
      expressions[0]: AssignmentExpression[111,118] operator="<<="
        left: Identifier[111,112] name="n"
        right: Literal[117,118] value=3 raw="3"
      expressions[1]: UpdateExpression[121,124] operator="++"
        argument: Identifier[121,122] name="n"
  body[8]: ExpressionStatement[126,141]
    expression: CallExpression[126,140]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: Identifier[138,139] name="n"
  body[9]: FunctionDeclaration[142,212] generator
    id: Identifier[152,157] name="steps"
    body: BlockStatement[160,212]
      body[0]: VariableDeclaration[163,173] kind="var"
        declarations: VariableDeclarator[167,172]
          id: Identifier[167,168] name="c"
          init: Literal[171,172] value=1 raw="1"
      body[1]: ExpressionStatement[175,193]
        expression: SequenceExpression[175,192]
          expressions[0]: UpdateExpression[175,178] operator="++"
            argument: Identifier[175,176] name="c"
          expressions[1]: YieldExpression[180,187]
            argument: Identifier[186,187] name="c"
          expressions[2]: UpdateExpression[189,192] operator="++"
            argument: Identifier[189,190] name="c"
      body[2]: ExpressionStatement[195,210]
        expression: CallExpression[195,209]
          callee: MemberExpression[195,206]
            object: Identifier[195,202] name="console"
            property: Identifier[203,206] name="log"
          arguments: Identifier[207,208] name="c"
  body[10]: ForOfStatement[213,251]
    left: VariableDeclaration[218,223] kind="var"
      declarations: VariableDeclarator[222,223]
        id: Identifier[222,223] name="v"
    right: CallExpression[227,234]
      callee: Identifier[227,232] name="steps"
    body: ExpressionStatement[236,251]
      expression: CallExpression[236,250]
        callee: MemberExpression[236,247]
          object: Identifier[236,243] name="console"
          property: Identifier[244,247] name="log"
        arguments: Identifier[248,249] name="v"
  body[11]: VariableDeclaration[252,329] kind="var"
    declarations: VariableDeclarator[256,328]
      id: Identifier[256,257] name="o"
      init: ObjectExpression[260,328]
        properties: Property[263,326] kind="init"
          key: Identifier[263,270] name="valueOf"
          value: FunctionExpression[272,326]
            body: BlockStatement[284,326]
              body[0]: ExpressionStatement[288,311]
                expression: CallExpression[288,310]
                  callee: MemberExpression[288,299]
                    object: Identifier[288,295] name="console"
                    property: Identifier[296,299] name="log"
                  arguments: Literal[300,309] value="valueOf" raw="\"valueOf\""
              body[1]: ReturnStatement[314,323]
                argument: Literal[321,322] value=3 raw="3"
  body[12]: VariableDeclaration[330,340] kind="var"
    declarations: VariableDeclarator[334,339]
      id: Identifier[334,335] name="p"
      init: Identifier[338,339] name="o"
  body[13]: ExpressionStatement[341,350]
    expression: SequenceExpression[341,349]
      expressions[0]: UpdateExpression[341,344] operator="++"
        argument: Identifier[341,342] name="p"
      expressions[1]: UpdateExpression[346,349] operator="++"
        argument: Identifier[346,347] name="p"
  body[14]: ExpressionStatement[351,366]
    expression: CallExpression[351,365]
      callee: MemberExpression[351,362]
        object: Identifier[351,358] name="console"
        property: Identifier[359,362] name="log"
      arguments: Identifier[363,364] name="p"
  body[15]: VariableDeclaration[367,377] kind="var"
    declarations: VariableDeclarator[371,376]
      id: Identifier[371,372] name="r"
      init: Literal[375,376] value=1 raw="1"
  body[16]: FunctionDeclaration[378,422]
    id: Identifier[387,391] name="read"
    body: BlockStatement[394,422]
      body: ExpressionStatement[397,420]
        expression: CallExpression[397,419]
          callee: MemberExpression[397,408]
            object: Identifier[397,404] name="console"
            property: Identifier[405,408] name="log"
          arguments[0]: Literal[409,415] value="read" raw="\"read\""
          arguments[1]: Identifier[417,418] name="r"
  body[17]: ExpressionStatement[423,435]
    expression: SequenceExpression[423,434]
      expressions[0]: UpdateExpression[423,426] operator="++"
        argument: Identifier[423,424] name="r"
      expressions[1]: CallExpression[428,434]
        callee: Identifier[428,432] name="read"
  body[18]: ExpressionStatement[436,451]
    expression: CallExpression[436,450]
      callee: MemberExpression[436,447]
        object: Identifier[436,443] name="console"
        property: Identifier[444,447] name="log"
      arguments: Identifier[448,449] name="r"
  body[19]: ExpressionStatement[452,459]
    expression: CallExpression[452,458]
      callee: Identifier[452,456] name="read"
```

## prints {"mode":"beautify"}: code

```
var a = 1, b = 2;
a--, b++;
console.log(a, b);
var s = "x";
s += 1, s += "y";
console.log(s);
var n = 1;
n <<= 3, n++;
console.log(n);
function* steps() {
  var c = 1;
  c++, yield c, c++;
  console.log(c);
}
for (var v of steps()) console.log(v);
var o =
  {
    valueOf: function() {
      console.log("valueOf");
      return 3;
    }
  };
var p = o;
p++, p++;
console.log(p);
var r = 1;
function read() {
  console.log("read", r);
}
r++, read();
console.log(r);
read();
```

## prints {"mode":"minify"}: code

```
var a=1,b=2;a--,b++;console.log(a,b);var s="x";s+=1,s+="y";console.log(s);var n=1;n<<=3,n++;console.log(n);function*steps(){var c=1;c++,yield c,c++;console.log(c)}for(var v of steps())console.log(v);var o={valueOf:function(){console.log("valueOf");return 3}};var p=o;p++,p++;console.log(p);var r=1;function read(){console.log("read",r)}r++,read();console.log(r);read();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(0,3),console.log("x1y"),console.log(9);for(var v of function*(){yield 2,console.log(3)}())console.log(v);var p={valueOf:function(){return console.log("valueOf"),3}};p++,p++,console.log(p);var r=1;function read(){console.log("read",r)}r++,read(),console.log(r),read();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1,b=2;a--,b++,console.log(a,b);var s="x";s+=1,s+="y",console.log(s);var n=1;n<<=3,n++,console.log(n);function*steps(){yield 2,console.log(3)}for(var v of steps())console.log(v);var o={valueOf:function(){return console.log("valueOf"),3}},p=o;p++,p++,console.log(p);var r=1;function read(){console.log("read",r)}r++,read(),console.log(r),read();
```

## prints {"mode":"copy"}: code

```
var a = 1,
	b = 2;
a--, b++;
console.log(a, b);
var s = "x";
(s += 1), (s += "y");
console.log(s);
var n = 1;
(n <<= 3), n++;
console.log(n);
function* steps() {
	var c = 1;
	c++, yield c, c++;
	console.log(c);
}
for (var v of steps()) console.log(v);
var o = {
	valueOf: function () {
		console.log("valueOf");
		return 3;
	}
};
var p = o;
p++, p++;
console.log(p);
var r = 1;
function read() {
	console.log("read", r);
}
r++, read();
console.log(r);
read();

```

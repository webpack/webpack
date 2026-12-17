## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] string[39,42|40,41]="a" ,[42,43] name[44,45] )[45,46] ;[46,47] }[48,49] name[50,51] ++/--[51,53] ;[53,54] [[55,56] void[58,62] function[63,71] ([72,73] )[73,74] {[75,76] name[79,86] .[86,87] name[87,90] ([90,91] string[91,98|92,97]="first" ,[98,99] name[100,101] )[101,102] ;[102,103] }[105,106] ([106,107] )[107,108] ,[108,109] name[111,112] ++/--[112,114] ][115,116] ;[116,117] [[118,119] name[121,122] ++/--[122,124] ,[124,125] void[127,131] function[132,140] ([141,142] name[142,143] )[143,144] {[145,146] name[149,156] .[156,157] name[157,160] ([160,161] string[161,169|162,168]="passed" ,[169,170] name[171,172] ,[172,173] name[174,175] )[175,176] ;[176,177] }[179,180] ([180,181] name[181,182] )[182,183] ,[183,184] name[186,187] ++/--[187,189] ][190,191] ;[191,192] ([193,194] {[194,195] name[197,198] :[198,199] void[200,204] function[205,213] ([214,215] )[215,216] {[217,218] name[221,222] ([222,223] )[223,224] ;[224,225] name[228,229] ++/--[229,231] ;[231,232] name[235,236] ([236,237] )[237,238] ;[238,239] }[241,242] ([242,243] )[243,244] ,[244,245] name[247,248] :[248,249] name[250,251] ++/--[251,253] }[254,255] )[255,256] ;[256,257] [[258,259] name[261,262] =[263,264] name[265,266] +/-[267,268] num[269,270] ,[270,271] typeof[273,279] void[280,284] function[285,293] ([294,295] )[295,296] {[297,298] name[301,308] .[308,309] name[309,312] ([312,313] string[313,326|314,325]="typeof void" ,[326,327] name[328,329] )[329,330] ;[330,331] }[333,334] ([334,335] )[335,336] ,[336,337] [[339,340] void[343,347] function[348,356] ([357,358] )[358,359] {[360,361] if[365,367] ([368,369] name[369,370] )[370,371] return[372,378] ;[378,379] name[383,390] .[390,391] name[391,394] ([394,395] string[395,402|396,401]="never" )[402,403] ;[403,404] }[407,408] ([408,409] )[409,410] ][412,413] ][414,415] ;[415,416] name[417,418] ++/--[418,420] ,[420,421] void[422,426] function[427,435] ([436,437] )[437,438] {[439,440] name[442,449] .[449,450] name[450,453] ([453,454] string[454,464|455,463]="sequence" ,[464,465] name[466,467] )[467,468] ;[468,469] }[470,471] ([471,472] )[472,473] ,[473,474] name[475,476] ++/--[476,478] ;[478,479] name[480,481] ++/--[481,483] ,[483,484] typeof[485,491] function[492,500] ([501,502] )[502,503] {[504,505] name[507,514] .[514,515] name[515,518] ([518,519] string[519,527|520,526]="typeof" ,[527,528] name[529,530] )[530,531] ;[531,532] }[533,534] ([534,535] )[535,536] ,[536,537] name[538,539] ++/--[539,541] ;[541,542] ([543,544] {[544,545] name[547,550] name[551,552] ([552,553] )[553,554] {[555,556] return[559,565] num[566,567] ;[567,568] }[570,571] ,[571,572] name[574,575] :[575,576] void[577,581] function[582,590] ([591,592] )[592,593] {[594,595] name[598,605] .[605,606] name[606,609] ([609,610] string[610,618|611,617]="getter" ,[618,619] name[620,621] )[621,622] ;[622,623] }[625,626] ([626,627] )[627,628] }[629,630] )[630,631] ;[631,632] name[633,640] .[640,641] name[641,644] ([644,645] name[645,646] )[646,647] ;[647,648] end=649
```

## parses: tree

```
Program[0,649] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,49]
    id: Identifier[20,21] name="a"
    body: BlockStatement[24,49]
      body: ExpressionStatement[27,47]
        expression: CallExpression[27,46]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments[0]: Literal[39,42] value="a" raw="\"a\""
          arguments[1]: Identifier[44,45] name="c"
  body[2]: ExpressionStatement[50,54]
    expression: UpdateExpression[50,53] operator="++"
      argument: Identifier[50,51] name="c"
  body[3]: ExpressionStatement[55,117]
    expression: ArrayExpression[55,116]
      elements[0]: UnaryExpression[58,108] prefix operator="void"
        argument: CallExpression[63,108]
          callee: FunctionExpression[63,106]
            body: BlockStatement[75,106]
              body: ExpressionStatement[79,103]
                expression: CallExpression[79,102]
                  callee: MemberExpression[79,90]
                    object: Identifier[79,86] name="console"
                    property: Identifier[87,90] name="log"
                  arguments[0]: Literal[91,98] value="first" raw="\"first\""
                  arguments[1]: Identifier[100,101] name="c"
      elements[1]: UpdateExpression[111,114] operator="++"
        argument: Identifier[111,112] name="c"
  body[4]: ExpressionStatement[118,192]
    expression: ArrayExpression[118,191]
      elements[0]: UpdateExpression[121,124] operator="++"
        argument: Identifier[121,122] name="c"
      elements[1]: UnaryExpression[127,183] prefix operator="void"
        argument: CallExpression[132,183]
          callee: FunctionExpression[132,180]
            params: Identifier[142,143] name="x"
            body: BlockStatement[145,180]
              body: ExpressionStatement[149,177]
                expression: CallExpression[149,176]
                  callee: MemberExpression[149,160]
                    object: Identifier[149,156] name="console"
                    property: Identifier[157,160] name="log"
                  arguments[0]: Literal[161,169] value="passed" raw="\"passed\""
                  arguments[1]: Identifier[171,172] name="x"
                  arguments[2]: Identifier[174,175] name="c"
          arguments: Identifier[181,182] name="c"
      elements[2]: UpdateExpression[186,189] operator="++"
        argument: Identifier[186,187] name="c"
  body[5]: ExpressionStatement[193,257]
    expression: ObjectExpression[194,255]
      properties[0]: Property[197,244] kind="init"
        key: Identifier[197,198] name="a"
        value: UnaryExpression[200,244] prefix operator="void"
          argument: CallExpression[205,244]
            callee: FunctionExpression[205,242]
              body: BlockStatement[217,242]
                body[0]: ExpressionStatement[221,225]
                  expression: CallExpression[221,224]
                    callee: Identifier[221,222] name="a"
                body[1]: ExpressionStatement[228,232]
                  expression: UpdateExpression[228,231] operator="++"
                    argument: Identifier[228,229] name="c"
                body[2]: ExpressionStatement[235,239]
                  expression: CallExpression[235,238]
                    callee: Identifier[235,236] name="a"
      properties[1]: Property[247,253] kind="init"
        key: Identifier[247,248] name="b"
        value: UpdateExpression[250,253] operator="++"
          argument: Identifier[250,251] name="c"
  body[6]: ExpressionStatement[258,416]
    expression: ArrayExpression[258,415]
      elements[0]: AssignmentExpression[261,270] operator="="
        left: Identifier[261,262] name="c"
        right: BinaryExpression[265,270] operator="+"
          left: Identifier[265,266] name="c"
          right: Literal[269,270] value=1 raw="1"
      elements[1]: UnaryExpression[273,336] prefix operator="typeof"
        argument: UnaryExpression[280,336] prefix operator="void"
          argument: CallExpression[285,336]
            callee: FunctionExpression[285,334]
              body: BlockStatement[297,334]
                body: ExpressionStatement[301,331]
                  expression: CallExpression[301,330]
                    callee: MemberExpression[301,312]
                      object: Identifier[301,308] name="console"
                      property: Identifier[309,312] name="log"
                    arguments[0]: Literal[313,326] value="typeof void" raw="\"typeof void\""
                    arguments[1]: Identifier[328,329] name="c"
      elements[2]: ArrayExpression[339,413]
        elements: UnaryExpression[343,410] prefix operator="void"
          argument: CallExpression[348,410]
            callee: FunctionExpression[348,408]
              body: BlockStatement[360,408]
                body[0]: IfStatement[365,379]
                  test: Identifier[369,370] name="c"
                  consequent: ReturnStatement[372,379]
                body[1]: ExpressionStatement[383,404]
                  expression: CallExpression[383,403]
                    callee: MemberExpression[383,394]
                      object: Identifier[383,390] name="console"
                      property: Identifier[391,394] name="log"
                    arguments: Literal[395,402] value="never" raw="\"never\""
  body[7]: ExpressionStatement[417,479]
    expression: SequenceExpression[417,478]
      expressions[0]: UpdateExpression[417,420] operator="++"
        argument: Identifier[417,418] name="c"
      expressions[1]: UnaryExpression[422,473] prefix operator="void"
        argument: CallExpression[427,473]
          callee: FunctionExpression[427,471]
            body: BlockStatement[439,471]
              body: ExpressionStatement[442,469]
                expression: CallExpression[442,468]
                  callee: MemberExpression[442,453]
                    object: Identifier[442,449] name="console"
                    property: Identifier[450,453] name="log"
                  arguments[0]: Literal[454,464] value="sequence" raw="\"sequence\""
                  arguments[1]: Identifier[466,467] name="c"
      expressions[2]: UpdateExpression[475,478] operator="++"
        argument: Identifier[475,476] name="c"
  body[8]: ExpressionStatement[480,542]
    expression: SequenceExpression[480,541]
      expressions[0]: UpdateExpression[480,483] operator="++"
        argument: Identifier[480,481] name="c"
      expressions[1]: UnaryExpression[485,536] prefix operator="typeof"
        argument: CallExpression[492,536]
          callee: FunctionExpression[492,534]
            body: BlockStatement[504,534]
              body: ExpressionStatement[507,532]
                expression: CallExpression[507,531]
                  callee: MemberExpression[507,518]
                    object: Identifier[507,514] name="console"
                    property: Identifier[515,518] name="log"
                  arguments[0]: Literal[519,527] value="typeof" raw="\"typeof\""
                  arguments[1]: Identifier[529,530] name="c"
      expressions[2]: UpdateExpression[538,541] operator="++"
        argument: Identifier[538,539] name="c"
  body[9]: ExpressionStatement[543,632]
    expression: ObjectExpression[544,630]
      properties[0]: Property[547,571] kind="get"
        key: Identifier[551,552] name="x"
        value: FunctionExpression[552,571]
          body: BlockStatement[555,571]
            body: ReturnStatement[559,568]
              argument: Literal[566,567] value=1 raw="1"
      properties[1]: Property[574,628] kind="init"
        key: Identifier[574,575] name="b"
        value: UnaryExpression[577,628] prefix operator="void"
          argument: CallExpression[582,628]
            callee: FunctionExpression[582,626]
              body: BlockStatement[594,626]
                body: ExpressionStatement[598,623]
                  expression: CallExpression[598,622]
                    callee: MemberExpression[598,609]
                      object: Identifier[598,605] name="console"
                      property: Identifier[606,609] name="log"
                    arguments[0]: Literal[610,618] value="getter" raw="\"getter\""
                    arguments[1]: Identifier[620,621] name="c"
  body[10]: ExpressionStatement[633,648]
    expression: CallExpression[633,647]
      callee: MemberExpression[633,644]
        object: Identifier[633,640] name="console"
        property: Identifier[641,644] name="log"
      arguments: Identifier[645,646] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
function a() {
  console.log("a", c);
}
c++;
[
  void function () {
    console.log("first", c);
  }(),
  c++
];
[
  c++,
  void function (x) {
    console.log("passed", x, c);
  }(c),
  c++
];
(
  {
    a: void function () {
      a();
      c++;
      a();
    }(),
    b: c++
  }
);
[
  c = c + 1,
  typeof void function () {
    console.log("typeof void", c);
  }(),
  [
    void function () {
      if (c) return;
      console.log("never");
    }()
  ]
];
c++,
void function () {
  console.log("sequence", c);
}(),
c++;
c++,
typeof function () {
  console.log("typeof", c);
}(),
c++;
(
  {
    get x() {
      return 1;
    },
    b: void function () {
      console.log("getter", c);
    }()
  }
);
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=0;function a(){console.log("a",c)}c++;[void function(){console.log("first",c)}(),c++];[c++,void function(x){console.log("passed",x,c)}(c),c++];({a:void function(){a();c++;a()}(),b:c++});[c=c+1,typeof void function(){console.log("typeof void",c)}(),[void function(){if(c)return;console.log("never")}()]];c++,void function(){console.log("sequence",c)}(),c++;c++,typeof function(){console.log("typeof",c)}(),c++;({get x(){return 1},b:void function(){console.log("getter",c)}()});console.log(c);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var c=0;function a(){console.log("a",c)}c++,console.log("first",c),c++,c++,function(x){console.log("passed",x,c)}(c),c++,a(),c++,a(),c++,c+=1,console.log("typeof void",c),c||console.log("never"),c++,console.log("sequence",c),c++,c++,console.log("typeof",c),c++,console.log("getter",c),console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=0;function a(){console.log("a",c)}c++,console.log("first",c),c++,c++,function(x){console.log("passed",x,c)}(c),c++,a(),c++,a(),c++,c+=1,console.log("typeof void",c),c||console.log("never"),c++,console.log("sequence",c),c++,c++,console.log("typeof",c),c++,console.log("getter",c),console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=0;function a(){console.log("a",c)}c++,console.log("first",c),c++,c++,function(o){console.log("passed",o,c)}(c),c++,a(),c++,a(),c++,c+=1,console.log("typeof void",c),c||console.log("never"),c++,console.log("sequence",c),c++,c++,console.log("typeof",c),c++,console.log("getter",c),console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
function a() {
	console.log("a", c);
}
c++;
[
	void function () {
		console.log("first", c);
	}(),
	c++
];
[
	c++,
	void function (x) {
		console.log("passed", x, c);
	}(c),
	c++
];
({
	a: void function () {
		a();
		c++;
		a();
	}(),
	b: c++
});
[
	c = c + 1,
	typeof void function () {
		console.log("typeof void", c);
	}(),
	[
		void function () {
			if (c) return;
			console.log("never");
		}()
	]
];
c++, void function () {
	console.log("sequence", c);
}(), c++;
c++, typeof function () {
	console.log("typeof", c);
}(), c++;
({
	get x() {
		return 1;
	},
	b: void function () {
		console.log("getter", c);
	}()
});
console.log(c);

```

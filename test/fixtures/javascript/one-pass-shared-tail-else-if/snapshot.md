## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,29] ,[29,30] name[31,36] )[36,37] {[38,39] name[41,44] .[44,45] name[45,49] ([49,50] name[50,54] )[54,55] ;[55,56] return[58,64] name[65,70] ;[70,71] }[72,73] function[74,82] name[83,84] ([84,85] )[85,86] {[87,88] name[90,93] .[93,94] name[94,98] ([98,99] string[99,102|100,101]="x" )[102,103] ;[103,104] }[105,106] function[107,115] name[116,117] ([117,118] )[118,119] {[120,121] name[123,126] .[126,127] name[127,131] ([131,132] string[132,135|133,134]="y" )[135,136] ;[136,137] }[138,139] for[140,143] ([144,145] var[145,148] name[149,150] =[151,152] num[153,154] ;[154,155] name[156,157] </>/<=/>=[158,159] num[160,161] ;[161,162] name[163,164] ++/--[164,166] )[166,167] {[168,169] if[171,173] ([174,175] name[175,176] ([176,177] string[177,180|178,179]="a" ,[180,181] name[182,183] ==/!=/===/!==[184,186] num[187,188] )[188,189] )[189,190] {[191,192] name[195,196] ([196,197] )[197,198] ;[198,199] }[201,202] else[203,207] if[208,210] ([211,212] name[212,213] ([213,214] string[214,217|215,216]="b" ,[217,218] name[219,220] ==/!=/===/!==[221,223] num[224,225] )[225,226] )[226,227] {[228,229] name[232,233] ([233,234] )[234,235] ;[235,236] }[238,239] else[240,244] if[245,247] ([248,249] name[249,250] ([250,251] string[251,254|252,253]="c" ,[254,255] name[256,257] ==/!=/===/!==[258,260] num[261,262] )[262,263] )[263,264] {[265,266] name[269,270] ([270,271] )[271,272] ;[272,273] }[275,276] else[277,281] {[282,283] name[286,287] ([287,288] )[288,289] ;[289,290] }[292,293] if[295,297] ([298,299] name[299,300] ([300,301] string[301,304|302,303]="z" ,[304,305] name[306,307] )[307,308] )[308,309] {[310,311] if[314,316] ([317,318] name[318,319] ([319,320] string[320,323|321,322]="f" ,[323,324] name[325,326] ==/!=/===/!==[327,329] num[330,331] )[331,332] )[332,333] name[334,335] ([335,336] )[336,337] ;[337,338] else[341,345] if[346,348] ([349,350] name[350,351] ([351,352] string[352,355|353,354]="g" ,[355,356] num[357,358] )[358,359] )[359,360] name[361,362] ([362,363] )[363,364] ;[364,365] else[368,372] name[373,374] ([374,375] )[375,376] ;[376,377] }[379,380] else[381,385] name[386,387] ([387,388] )[388,389] ;[389,390] }[391,392] name[393,400] .[400,401] name[401,404] ([404,405] name[405,408] .[408,409] name[409,413] ([413,414] )[414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,73]
    id: Identifier[23,24] name="t"
    params[0]: Identifier[25,29] name="name"
    params[1]: Identifier[31,36] name="value"
    body: BlockStatement[38,73]
      body[0]: ExpressionStatement[41,56]
        expression: CallExpression[41,55]
          callee: MemberExpression[41,49]
            object: Identifier[41,44] name="log"
            property: Identifier[45,49] name="push"
          arguments: Identifier[50,54] name="name"
      body[1]: ReturnStatement[58,71]
        argument: Identifier[65,70] name="value"
  body[2]: FunctionDeclaration[74,106]
    id: Identifier[83,84] name="x"
    body: BlockStatement[87,106]
      body: ExpressionStatement[90,104]
        expression: CallExpression[90,103]
          callee: MemberExpression[90,98]
            object: Identifier[90,93] name="log"
            property: Identifier[94,98] name="push"
          arguments: Literal[99,102] value="x" raw="\"x\""
  body[3]: FunctionDeclaration[107,139]
    id: Identifier[116,117] name="y"
    body: BlockStatement[120,139]
      body: ExpressionStatement[123,137]
        expression: CallExpression[123,136]
          callee: MemberExpression[123,131]
            object: Identifier[123,126] name="log"
            property: Identifier[127,131] name="push"
          arguments: Literal[132,135] value="y" raw="\"y\""
  body[4]: ForStatement[140,392]
    init: VariableDeclaration[145,154] kind="var"
      declarations: VariableDeclarator[149,154]
        id: Identifier[149,150] name="i"
        init: Literal[153,154] value=0 raw="0"
    test: BinaryExpression[156,161] operator="<"
      left: Identifier[156,157] name="i"
      right: Literal[160,161] value=4 raw="4"
    update: UpdateExpression[163,166] operator="++"
      argument: Identifier[163,164] name="i"
    body: BlockStatement[168,392]
      body[0]: IfStatement[171,293]
        test: CallExpression[175,189]
          callee: Identifier[175,176] name="t"
          arguments[0]: Literal[177,180] value="a" raw="\"a\""
          arguments[1]: BinaryExpression[182,188] operator="=="
            left: Identifier[182,183] name="i"
            right: Literal[187,188] value=1 raw="1"
        consequent: BlockStatement[191,202]
          body: ExpressionStatement[195,199]
            expression: CallExpression[195,198]
              callee: Identifier[195,196] name="x"
        alternate: IfStatement[208,293]
          test: CallExpression[212,226]
            callee: Identifier[212,213] name="t"
            arguments[0]: Literal[214,217] value="b" raw="\"b\""
            arguments[1]: BinaryExpression[219,225] operator="=="
              left: Identifier[219,220] name="i"
              right: Literal[224,225] value=2 raw="2"
          consequent: BlockStatement[228,239]
            body: ExpressionStatement[232,236]
              expression: CallExpression[232,235]
                callee: Identifier[232,233] name="x"
          alternate: IfStatement[245,293]
            test: CallExpression[249,263]
              callee: Identifier[249,250] name="t"
              arguments[0]: Literal[251,254] value="c" raw="\"c\""
              arguments[1]: BinaryExpression[256,262] operator="=="
                left: Identifier[256,257] name="i"
                right: Literal[261,262] value=3 raw="3"
            consequent: BlockStatement[265,276]
              body: ExpressionStatement[269,273]
                expression: CallExpression[269,272]
                  callee: Identifier[269,270] name="x"
            alternate: BlockStatement[282,293]
              body: ExpressionStatement[286,290]
                expression: CallExpression[286,289]
                  callee: Identifier[286,287] name="x"
      body[1]: IfStatement[295,390]
        test: CallExpression[299,308]
          callee: Identifier[299,300] name="t"
          arguments[0]: Literal[301,304] value="z" raw="\"z\""
          arguments[1]: Identifier[306,307] name="i"
        consequent: BlockStatement[310,380]
          body: IfStatement[314,377]
            test: CallExpression[318,332]
              callee: Identifier[318,319] name="t"
              arguments[0]: Literal[320,323] value="f" raw="\"f\""
              arguments[1]: BinaryExpression[325,331] operator="=="
                left: Identifier[325,326] name="i"
                right: Literal[330,331] value=1 raw="1"
            consequent: ExpressionStatement[334,338]
              expression: CallExpression[334,337]
                callee: Identifier[334,335] name="x"
            alternate: IfStatement[346,377]
              test: CallExpression[350,359]
                callee: Identifier[350,351] name="t"
                arguments[0]: Literal[352,355] value="g" raw="\"g\""
                arguments[1]: Literal[357,358] value=0 raw="0"
              consequent: ExpressionStatement[361,365]
                expression: CallExpression[361,364]
                  callee: Identifier[361,362] name="x"
              alternate: ExpressionStatement[373,377]
                expression: CallExpression[373,376]
                  callee: Identifier[373,374] name="x"
        alternate: ExpressionStatement[386,390]
          expression: CallExpression[386,389]
            callee: Identifier[386,387] name="y"
  body[5]: ExpressionStatement[393,417]
    expression: CallExpression[393,416]
      callee: MemberExpression[393,404]
        object: Identifier[393,400] name="console"
        property: Identifier[401,404] name="log"
      arguments: CallExpression[405,415]
        callee: MemberExpression[405,413]
          object: Identifier[405,408] name="log"
          property: Identifier[409,413] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function t(name, value) {
  log.push(name);
  return value;
}
function x() {
  log.push("x");
}
function y() {
  log.push("y");
}
for (var i = 0; i < 4; i++) {
  if (t("a", i == 1)) {
    x();
  } else if (t("b", i == 2)) {
    x();
  } else if (t("c", i == 3)) {
    x();
  } else {
    x();
  }
  if (t("z", i)) {
    if (t("f", i == 1)) x(); else if (t("g", 0)) x(); else x();
  } else y();
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function t(name,value){log.push(name);return value}function x(){log.push("x")}function y(){log.push("y")}for(var i=0;i<4;i++){if(t("a",i==1)){x()}else if(t("b",i==2)){x()}else if(t("c",i==3)){x()}else{x()}if(t("z",i)){if(t("f",i==1))x();else if(t("g",0))x();else x()}else y()}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function t(name,value){return log.push(name),value}function x(){log.push("x")}for(var i=0;i<4;i++)t("a",i==1)||t("b",i==2)||t("c",i==3),x(),t("z",i)?(t("f",i==1)||t("g",0),x()):log.push("y");console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function t(name,value){return log.push(name),value}function x(){log.push("x")}function y(){log.push("y")}for(var i=0;i<4;i++)t("a",i==1)||t("b",i==2)||t("c",i==3),x(),t("z",i)?(t("f",i==1)||t("g",0),x()):y();console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function t(name, value) {
	log.push(name);
	return value;
}
function x() {
	log.push("x");
}
function y() {
	log.push("y");
}
for (var i = 0; i < 4; i++) {
	if (t("a", i == 1)) {
		x();
	} else if (t("b", i == 2)) {
		x();
	} else if (t("c", i == 3)) {
		x();
	} else {
		x();
	}
	if (t("z", i)) {
		if (t("f", i == 1)) x();
		else if (t("g", 0)) x();
		else x();
	} else y();
}
console.log(log.join());

```

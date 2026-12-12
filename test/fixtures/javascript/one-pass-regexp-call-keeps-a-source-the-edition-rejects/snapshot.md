## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] ,[20,21] name[22,27] )[27,28] {[29,30] try[32,35] {[36,37] return[40,46] name[47,53] ([53,54] name[54,59] ==/!=/===/!==[60,63] name[64,73] ?[74,75] name[76,82] ([82,83] name[83,89] )[89,90] :[91,92] new[93,96] name[97,103] ([103,104] name[104,110] ,[110,111] name[112,117] )[117,118] )[118,119] ;[119,120] }[122,123] catch[124,129] ([130,131] name[131,136] )[136,137] {[138,139] return[142,148] name[149,154] .[154,155] name[155,159] ;[159,160] }[162,163] }[164,165] function[166,174] name[175,184] ([184,185] )[185,186] {[187,188] try[190,193] {[194,195] var[198,201] name[202,203] =[204,205] name[206,212] ([212,213] string[213,221|214,220]="(?i:a)" )[221,222] ;[222,223] var[226,229] name[230,231] =[232,233] new[234,237] name[238,244] ([244,245] string[245,255|246,254]="(?-i:a)b" ,[255,256] string[257,260|258,259]="i" )[260,261] ;[261,262] return[265,271] [[272,273] name[273,274] .[274,275] name[275,279] ([279,280] string[280,283|281,282]="A" )[283,284] ,[284,285] name[286,287] .[287,288] name[288,292] ([292,293] string[293,297|294,296]="aB" )[297,298] ][298,299] .[299,300] name[300,304] ([304,305] )[305,306] ;[306,307] }[309,310] catch[311,316] ([317,318] name[318,323] )[323,324] {[325,326] return[329,335] name[336,341] .[341,342] name[342,346] ;[346,347] }[349,350] }[351,352] name[353,360] .[360,361] name[361,364] ([364,365] name[365,374] ([374,375] )[375,376] )[376,377] ;[377,378] name[379,386] .[386,387] name[387,390] ([390,391] name[391,395] ([395,396] string[396,401|397,400]="a/b" ,[401,402] string[403,407|404,406]="ig" )[407,408] ,[408,409] name[410,414] ([414,415] string[415,421|416,420]="[/]x" ,[421,422] string[423,426|424,425]="m" )[426,427] ,[427,428] name[429,433] ([433,434] string[434,440|435,439]="\\d+" )[440,441] )[441,442] ;[442,443] var[444,447] name[448,454] =[455,456] name[457,463] ([463,464] string[464,467|465,466]="a" ,[467,468] string[469,472|470,471]="y" )[472,473] ;[473,474] var[475,478] name[479,486] =[487,488] name[489,495] ([495,496] string[496,505|497,504]="\\u{61}" ,[505,506] string[507,510|508,509]="u" )[510,511] ;[511,512] name[513,520] .[520,521] name[521,524] ([524,525] name[525,531] .[531,532] name[532,538] ,[538,539] name[540,547] .[547,548] name[548,552] ([552,553] string[553,556|554,555]="a" )[556,557] )[557,558] ;[558,559] end=560
```

## parses: tree

```
Program[0,560] sourceType="module"
  body[0]: FunctionDeclaration[0,165]
    id: Identifier[9,13] name="make"
    params[0]: Identifier[14,20] name="source"
    params[1]: Identifier[22,27] name="flags"
    body: BlockStatement[29,165]
      body: TryStatement[32,163]
        block: BlockStatement[36,123]
          body: ReturnStatement[40,120]
            argument: CallExpression[47,119]
              callee: Identifier[47,53] name="String"
              arguments: ConditionalExpression[54,118]
                test: BinaryExpression[54,73] operator="==="
                  left: Identifier[54,59] name="flags"
                  right: Identifier[64,73] name="undefined"
                consequent: CallExpression[76,90]
                  callee: Identifier[76,82] name="RegExp"
                  arguments: Identifier[83,89] name="source"
                alternate: NewExpression[93,118]
                  callee: Identifier[97,103] name="RegExp"
                  arguments[0]: Identifier[104,110] name="source"
                  arguments[1]: Identifier[112,117] name="flags"
        handler: CatchClause[124,163]
          param: Identifier[131,136] name="error"
          body: BlockStatement[138,163]
            body: ReturnStatement[142,160]
              argument: MemberExpression[149,159]
                object: Identifier[149,154] name="error"
                property: Identifier[155,159] name="name"
  body[1]: FunctionDeclaration[166,352]
    id: Identifier[175,184] name="modifiers"
    body: BlockStatement[187,352]
      body: TryStatement[190,350]
        block: BlockStatement[194,310]
          body[0]: VariableDeclaration[198,223] kind="var"
            declarations: VariableDeclarator[202,222]
              id: Identifier[202,203] name="a"
              init: CallExpression[206,222]
                callee: Identifier[206,212] name="RegExp"
                arguments: Literal[213,221] value="(?i:a)" raw="\"(?i:a)\""
          body[1]: VariableDeclaration[226,262] kind="var"
            declarations: VariableDeclarator[230,261]
              id: Identifier[230,231] name="b"
              init: NewExpression[234,261]
                callee: Identifier[238,244] name="RegExp"
                arguments[0]: Literal[245,255] value="(?-i:a)b" raw="\"(?-i:a)b\""
                arguments[1]: Literal[257,260] value="i" raw="\"i\""
          body[2]: ReturnStatement[265,307]
            argument: CallExpression[272,306]
              callee: MemberExpression[272,304]
                object: ArrayExpression[272,299]
                  elements[0]: CallExpression[273,284]
                    callee: MemberExpression[273,279]
                      object: Identifier[273,274] name="a"
                      property: Identifier[275,279] name="test"
                    arguments: Literal[280,283] value="A" raw="\"A\""
                  elements[1]: CallExpression[286,298]
                    callee: MemberExpression[286,292]
                      object: Identifier[286,287] name="b"
                      property: Identifier[288,292] name="test"
                    arguments: Literal[293,297] value="aB" raw="\"aB\""
                property: Identifier[300,304] name="join"
        handler: CatchClause[311,350]
          param: Identifier[318,323] name="error"
          body: BlockStatement[325,350]
            body: ReturnStatement[329,347]
              argument: MemberExpression[336,346]
                object: Identifier[336,341] name="error"
                property: Identifier[342,346] name="name"
  body[2]: ExpressionStatement[353,378]
    expression: CallExpression[353,377]
      callee: MemberExpression[353,364]
        object: Identifier[353,360] name="console"
        property: Identifier[361,364] name="log"
      arguments: CallExpression[365,376]
        callee: Identifier[365,374] name="modifiers"
  body[3]: ExpressionStatement[379,443]
    expression: CallExpression[379,442]
      callee: MemberExpression[379,390]
        object: Identifier[379,386] name="console"
        property: Identifier[387,390] name="log"
      arguments[0]: CallExpression[391,408]
        callee: Identifier[391,395] name="make"
        arguments[0]: Literal[396,401] value="a/b" raw="\"a/b\""
        arguments[1]: Literal[403,407] value="ig" raw="\"ig\""
      arguments[1]: CallExpression[410,427]
        callee: Identifier[410,414] name="make"
        arguments[0]: Literal[415,421] value="[/]x" raw="\"[/]x\""
        arguments[1]: Literal[423,426] value="m" raw="\"m\""
      arguments[2]: CallExpression[429,441]
        callee: Identifier[429,433] name="make"
        arguments: Literal[434,440] value="\\d+" raw="\"\\\\d+\""
  body[4]: VariableDeclaration[444,474] kind="var"
    declarations: VariableDeclarator[448,473]
      id: Identifier[448,454] name="sticky"
      init: CallExpression[457,473]
        callee: Identifier[457,463] name="RegExp"
        arguments[0]: Literal[464,467] value="a" raw="\"a\""
        arguments[1]: Literal[469,472] value="y" raw="\"y\""
  body[5]: VariableDeclaration[475,512] kind="var"
    declarations: VariableDeclarator[479,511]
      id: Identifier[479,486] name="unicode"
      init: CallExpression[489,511]
        callee: Identifier[489,495] name="RegExp"
        arguments[0]: Literal[496,505] value="\\u{61}" raw="\"\\\\u{61}\""
        arguments[1]: Literal[507,510] value="u" raw="\"u\""
  body[6]: ExpressionStatement[513,559]
    expression: CallExpression[513,558]
      callee: MemberExpression[513,524]
        object: Identifier[513,520] name="console"
        property: Identifier[521,524] name="log"
      arguments[0]: MemberExpression[525,538]
        object: Identifier[525,531] name="sticky"
        property: Identifier[532,538] name="sticky"
      arguments[1]: CallExpression[540,557]
        callee: MemberExpression[540,552]
          object: Identifier[540,547] name="unicode"
          property: Identifier[548,552] name="test"
        arguments: Literal[553,556] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
function make(source, flags) {
  try {
    return String(
      flags === undefined ? RegExp(source) : new RegExp(source, flags)
    );
  } catch (error) {
    return error.name;
  }
}
function modifiers() {
  try {
    var a = RegExp("(?i:a)");
    var b = new RegExp("(?-i:a)b", "i");
    return [a.test("A"), b.test("aB")].join();
  } catch (error) {
    return error.name;
  }
}
console.log(modifiers());
console.log(make("a/b", "ig"), make("[/]x", "m"), make("\\d+"));
var sticky = RegExp("a", "y");
var unicode = RegExp("\\u{61}", "u");
console.log(sticky.sticky, unicode.test("a"));
```

## prints {"mode":"minify"}: code

```
function make(source,flags){try{return String(flags===undefined?RegExp(source):new RegExp(source,flags))}catch(error){return error.name}}function modifiers(){try{var a=RegExp("(?i:a)");var b=new RegExp("(?-i:a)b","i");return[a.test("A"),b.test("aB")].join()}catch(error){return error.name}}console.log(modifiers());console.log(make("a/b","ig"),make("[/]x","m"),make("\\d+"));var sticky=RegExp("a","y");var unicode=RegExp("\\u{61}","u");console.log(sticky.sticky,unicode.test("a"));
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false,"ecma":2015}: code

```
function make(source,flags){try{return(flags===void 0?RegExp(source):new RegExp(source,flags))+""}catch(error){return error.name}}function modifiers(){try{var a=RegExp(`(?i:a)`),b=RegExp(`(?-i:a)b`,`i`);return[a.test(`A`),b.test(`aB`)].join()}catch(error){return error.name}}console.log(modifiers()),console.log(make(`a/b`,`ig`),make(`[/]x`,`m`),make(`\\d+`));var sticky=/a/y,unicode=/\u{61}/u;console.log(sticky.sticky,unicode.test(`a`));
```

## prints {"mode":"minify","compress":{"unsafe":true,"toplevel":true},"mangle":{"toplevel":true},"ecma":2015}: code

```
function e(e,r){try{return(r===void 0?RegExp(e):new RegExp(e,r))+""}catch(e){return e.name}}console.log(function(){try{var e=RegExp(`(?i:a)`),r=RegExp(`(?-i:a)b`,`i`);return[e.test(`A`),r.test(`aB`)].join()}catch(e){return e.name}}()),console.log(e(`a/b`,`ig`),e(`[/]x`,`m`),e(`\\d+`));var r=/a/y,a=/\u{61}/u;console.log(r.sticky,a.test(`a`));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(source,flags){try{return String(flags===void 0?RegExp(source):new RegExp(source,flags))}catch(error){return error.name}}function modifiers(){try{var a=RegExp("(?i:a)"),b=RegExp("(?-i:a)b","i");return[a.test("A"),b.test("aB")].join()}catch(error){return error.name}}console.log(modifiers()),console.log(make("a/b","ig"),make("[/]x","m"),make("\\d+"));var sticky=RegExp("a","y"),unicode=RegExp("\\u{61}","u");console.log(sticky.sticky,unicode.test("a"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e,r){try{return String(r===void 0?RegExp(e):new RegExp(e,r))}catch(e){return e.name}}console.log(function(){try{var e=RegExp("(?i:a)"),r=RegExp("(?-i:a)b","i");return[e.test("A"),r.test("aB")].join()}catch(e){return e.name}}()),console.log(e("a/b","ig"),e("[/]x","m"),e("\\d+"));var r=RegExp("a","y"),a=RegExp("\\u{61}","u");console.log(r.sticky,a.test("a"));
```

## prints {"mode":"copy"}: code

```
function make(source, flags) {
	try {
		return String(flags === undefined ? RegExp(source) : new RegExp(source, flags));
	} catch (error) {
		return error.name;
	}
}
function modifiers() {
	try {
		var a = RegExp("(?i:a)");
		var b = new RegExp("(?-i:a)b", "i");
		return [a.test("A"), b.test("aB")].join();
	} catch (error) {
		return error.name;
	}
}
console.log(modifiers());
console.log(make("a/b", "ig"), make("[/]x", "m"), make("\\d+"));
var sticky = RegExp("a", "y");
var unicode = RegExp("\\u{61}", "u");
console.log(sticky.sticky, unicode.test("a"));

```

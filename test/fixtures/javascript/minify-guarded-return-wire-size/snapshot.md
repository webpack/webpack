## tokenizes: tokens

```
var[0,3] name[4,16] =[17,18] function[19,27] ([28,29] name[29,32] )[32,33] {[34,35] var[37,40] name[41,46] =[47,48] function[49,57] ([58,59] name[59,64] )[64,65] {[66,67] return[70,76] name[77,82] .[82,83] name[83,88] ([88,89] string[89,92|90,91]="." )[92,93] .[93,94] name[94,97] ([97,98] function[98,106] ([107,108] name[108,112] )[112,113] {[114,115] return[119,125] +/-[126,127] name[127,131] ==/!=/===/!==[132,134] name[135,139] ?[140,141] +/-[142,143] name[143,147] :[148,149] name[150,154] ;[154,155] }[158,159] )[159,160] ;[160,161] }[163,164] ;[164,165] var[167,170] name[171,176] =[177,178] regexp[179,216|180,215]=/^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/ .[216,217] name[217,221] ([221,222] name[222,225] )[225,226] ;[226,227] var[229,232] name[233,240] =[241,242] name[243,248] [[248,249] num[249,250] ][250,251] ?[252,253] name[254,259] ([259,260] name[260,265] [[265,266] num[266,267] ][267,268] )[268,269] :[270,271] [[272,273] ][273,274] ;[274,275] if[277,279] ([280,281] name[281,286] [[286,287] num[287,288] ][288,289] )[289,290] {[291,292] name[295,302] .[302,303] name[303,309] ++/--[309,311] ;[311,312] name[315,322] .[322,323] name[323,327] .[327,328] name[328,333] ([333,334] name[334,341] ,[341,342] name[343,348] ([348,349] name[349,354] [[354,355] num[355,356] ][356,357] )[357,358] )[358,359] ;[359,360] }[362,363] if[365,367] ([368,369] name[369,374] [[374,375] num[375,376] ][376,377] )[377,378] {[379,380] name[383,390] .[390,391] name[391,395] ([395,396] [[396,397] ][397,398] )[398,399] ;[399,400] name[403,410] .[410,411] name[411,415] .[415,416] name[416,421] ([421,422] name[422,429] ,[429,430] name[431,436] ([436,437] name[437,442] [[442,443] num[443,444] ][444,445] )[445,446] )[446,447] ;[447,448] }[450,451] return[453,459] name[460,467] ;[467,468] }[469,470] ;[470,471] name[472,479] .[479,480] name[480,483] ([483,484] name[484,488] .[488,489] name[489,498] ([498,499] name[499,511] ([511,512] string[512,535|513,534]="1.2.3-alpha.1+build.2" )[535,536] )[536,537] )[537,538] ;[538,539] end=540
```

## parses: tree

```
Program[0,540] sourceType="module"
  body[0]: VariableDeclaration[0,471] kind="var"
    declarations: VariableDeclarator[4,470]
      id: Identifier[4,16] name="parseVersion"
      init: FunctionExpression[19,470]
        params: Identifier[29,32] name="str"
        body: BlockStatement[34,470]
          body[0]: VariableDeclaration[37,165] kind="var"
            declarations: VariableDeclarator[41,164]
              id: Identifier[41,46] name="split"
              init: FunctionExpression[49,164]
                params: Identifier[59,64] name="value"
                body: BlockStatement[66,164]
                  body: ReturnStatement[70,161]
                    argument: CallExpression[77,160]
                      callee: MemberExpression[77,97]
                        object: CallExpression[77,93]
                          callee: MemberExpression[77,88]
                            object: Identifier[77,82] name="value"
                            property: Identifier[83,88] name="split"
                          arguments: Literal[89,92] value="." raw="\".\""
                        property: Identifier[94,97] name="map"
                      arguments: FunctionExpression[98,159]
                        params: Identifier[108,112] name="item"
                        body: BlockStatement[114,159]
                          body: ReturnStatement[119,155]
                            argument: ConditionalExpression[126,154]
                              test: BinaryExpression[126,139] operator="=="
                                left: UnaryExpression[126,131] prefix operator="+"
                                  argument: Identifier[127,131] name="item"
                                right: Identifier[135,139] name="item"
                              consequent: UnaryExpression[142,147] prefix operator="+"
                                argument: Identifier[143,147] name="item"
                              alternate: Identifier[150,154] name="item"
          body[1]: VariableDeclaration[167,227] kind="var"
            declarations: VariableDeclarator[171,226]
              id: Identifier[171,176] name="match"
              init: CallExpression[179,226]
                callee: MemberExpression[179,221]
                  object: Literal[179,216] raw="/^([^-+]+)?(?:-([^+]+))?(?:\\+(.+))?$/"
                  property: Identifier[217,221] name="exec"
                arguments: Identifier[222,225] name="str"
          body[2]: VariableDeclaration[229,275] kind="var"
            declarations: VariableDeclarator[233,274]
              id: Identifier[233,240] name="version"
              init: ConditionalExpression[243,274]
                test: MemberExpression[243,251] computed
                  object: Identifier[243,248] name="match"
                  property: Literal[249,250] value=1 raw="1"
                consequent: CallExpression[254,269]
                  callee: Identifier[254,259] name="split"
                  arguments: MemberExpression[260,268] computed
                    object: Identifier[260,265] name="match"
                    property: Literal[266,267] value=1 raw="1"
                alternate: ArrayExpression[272,274]
          body[3]: IfStatement[277,363]
            test: MemberExpression[281,289] computed
              object: Identifier[281,286] name="match"
              property: Literal[287,288] value=2 raw="2"
            consequent: BlockStatement[291,363]
              body[0]: ExpressionStatement[295,312]
                expression: UpdateExpression[295,311] operator="++"
                  argument: MemberExpression[295,309]
                    object: Identifier[295,302] name="version"
                    property: Identifier[303,309] name="length"
              body[1]: ExpressionStatement[315,360]
                expression: CallExpression[315,359]
                  callee: MemberExpression[315,333]
                    object: MemberExpression[315,327]
                      object: Identifier[315,322] name="version"
                      property: Identifier[323,327] name="push"
                    property: Identifier[328,333] name="apply"
                  arguments[0]: Identifier[334,341] name="version"
                  arguments[1]: CallExpression[343,358]
                    callee: Identifier[343,348] name="split"
                    arguments: MemberExpression[349,357] computed
                      object: Identifier[349,354] name="match"
                      property: Literal[355,356] value=2 raw="2"
          body[4]: IfStatement[365,451]
            test: MemberExpression[369,377] computed
              object: Identifier[369,374] name="match"
              property: Literal[375,376] value=3 raw="3"
            consequent: BlockStatement[379,451]
              body[0]: ExpressionStatement[383,400]
                expression: CallExpression[383,399]
                  callee: MemberExpression[383,395]
                    object: Identifier[383,390] name="version"
                    property: Identifier[391,395] name="push"
                  arguments: ArrayExpression[396,398]
              body[1]: ExpressionStatement[403,448]
                expression: CallExpression[403,447]
                  callee: MemberExpression[403,421]
                    object: MemberExpression[403,415]
                      object: Identifier[403,410] name="version"
                      property: Identifier[411,415] name="push"
                    property: Identifier[416,421] name="apply"
                  arguments[0]: Identifier[422,429] name="version"
                  arguments[1]: CallExpression[431,446]
                    callee: Identifier[431,436] name="split"
                    arguments: MemberExpression[437,445] computed
                      object: Identifier[437,442] name="match"
                      property: Literal[443,444] value=3 raw="3"
          body[5]: ReturnStatement[453,468]
            argument: Identifier[460,467] name="version"
  body[1]: ExpressionStatement[472,539]
    expression: CallExpression[472,538]
      callee: MemberExpression[472,483]
        object: Identifier[472,479] name="console"
        property: Identifier[480,483] name="log"
      arguments: CallExpression[484,537]
        callee: MemberExpression[484,498]
          object: Identifier[484,488] name="JSON"
          property: Identifier[489,498] name="stringify"
        arguments: CallExpression[499,536]
          callee: Identifier[499,511] name="parseVersion"
          arguments: Literal[512,535] value="1.2.3-alpha.1+build.2" raw="\"1.2.3-alpha.1+build.2\""
```

## prints {"mode":"beautify"}: code

```
var parseVersion =
  function(str) {
    var split =
      function(value) {
        return value.split(".").map(
          function(item) {
            return +item == item ? +item : item;
          }
        );
      };
    var match = /^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(str);
    var version = match[1] ? split(match[1]) : [];
    if (match[2]) {
      version.length++;
      version.push.apply(version, split(match[2]));
    }
    if (match[3]) {
      version.push([]);
      version.push.apply(version, split(match[3]));
    }
    return version;
  };
console.log(JSON.stringify(parseVersion("1.2.3-alpha.1+build.2")));
```

## prints {"mode":"minify"}: code

```
var parseVersion=function(str){var split=function(value){return value.split(".").map(function(item){return+item==item?+item:item})};var match=/^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(str);var version=match[1]?split(match[1]):[];if(match[2]){version.length++;version.push.apply(version,split(match[2]))}if(match[3]){version.push([]);version.push.apply(version,split(match[3]))}return version};console.log(JSON.stringify(parseVersion("1.2.3-alpha.1+build.2")));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true}: code

```
var parseVersion=function(i){var t=function(i){return i.split(".").map(function(i){return+i==i?+i:i})},e=/^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(i),r=e[1]?t(e[1]):[];if(e[2])r.length++,r.push.apply(r,t(e[2]));if(e[3])r.push([]),r.push.apply(r,t(e[3]));return r};console.log(JSON.stringify(parseVersion("1.2.3-alpha.1+build.2")));
```

## prints {"mode":"copy"}: code

```
var parseVersion = function (str) {
	var split = function (value) {
		return value.split(".").map(function (item) {
			return +item == item ? +item : item;
		});
	};
	var match = /^([^-+]+)?(?:-([^+]+))?(?:\+(.+))?$/.exec(str);
	var version = match[1] ? split(match[1]) : [];
	if (match[2]) {
		version.length++;
		version.push.apply(version, split(match[2]));
	}
	if (match[3]) {
		version.push([]);
		version.push.apply(version, split(match[3]));
	}
	return version;
};
console.log(JSON.stringify(parseVersion("1.2.3-alpha.1+build.2")));

```

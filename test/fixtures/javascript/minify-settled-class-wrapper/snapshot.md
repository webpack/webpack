## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,35] ([35,36] )[36,37] {[38,39] name[41,44] name[45,50] ;[50,51] var[53,56] name[57,63] =[64,65] class[66,71] name[72,77] {[78,79] name[82,88] name[89,94] =[95,96] ([97,98] name[98,104] .[104,105] name[105,109] ([109,110] string[110,118|111,117]="static" )[118,119] ,[119,120] name[121,126] =[127,128] name[129,134] )[134,135] ;[135,136] name[139,142] ([142,143] )[143,144] {[145,146] return[150,156] name[157,162] ==/!=/===/!==[163,166] name[167,172] ;[172,173] }[176,177] }[179,180] ;[180,181] return[183,189] name[190,195] ;[195,196] }[197,198] var[199,202] name[203,204] =[205,206] name[207,216] ([216,217] )[217,218] ;[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,238] .[238,239] name[239,243] ([243,244] string[244,247|245,246]="|" )[247,248] ,[248,249] name[250,251] .[251,252] name[252,257] ==/!=/===/!==[258,261] name[262,263] ,[263,264] new[265,268] name[269,270] ([270,271] )[271,272] .[272,273] name[273,276] ([276,277] )[277,278] )[278,279] ;[279,280] function[282,290] name[291,304] ([304,305] )[305,306] {[307,308] name[310,313] name[314,319] ;[319,320] var[322,325] name[326,332] =[333,334] class[335,340] name[341,346] {[347,348] name[351,357] name[358,363] =[364,365] ([366,367] name[367,373] .[373,374] name[374,378] ([378,379] string[379,386|380,385]="throw" )[386,387] ,[387,388] name[389,396] ([396,397] )[397,398] ,[398,399] name[400,405] =[406,407] name[408,413] )[413,414] ;[414,415] }[417,418] ;[418,419] return[421,427] name[428,433] ;[433,434] }[435,436] try[437,440] {[441,442] name[444,457] ([457,458] )[458,459] ;[459,460] }[461,462] catch[463,468] ([469,470] name[470,475] )[475,476] {[477,478] name[480,487] .[487,488] name[488,491] ([491,492] name[492,497] .[497,498] name[498,502] ,[502,503] name[504,510] .[510,511] name[511,515] ([515,516] string[516,519|517,518]="|" )[519,520] )[520,521] ;[521,522] }[523,524] end=525
```

## parses: tree

```
Program[0,525] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,198]
    id: Identifier[26,35] name="keepClass"
    body: BlockStatement[38,198]
      body[0]: VariableDeclaration[41,51] kind="let"
        declarations: VariableDeclarator[45,50]
          id: Identifier[45,50] name="saved"
      body[1]: VariableDeclaration[53,181] kind="var"
        declarations: VariableDeclarator[57,180]
          id: Identifier[57,63] name="unused"
          init: ClassExpression[66,180]
            id: Identifier[72,77] name="Named"
            body: ClassBody[78,180]
              body[0]: PropertyDefinition[82,136] static
                key: Identifier[89,94] name="value"
                value: SequenceExpression[98,134]
                  expressions[0]: CallExpression[98,119]
                    callee: MemberExpression[98,109]
                      object: Identifier[98,104] name="events"
                      property: Identifier[105,109] name="push"
                    arguments: Literal[110,118] value="static" raw="\"static\""
                  expressions[1]: AssignmentExpression[121,134] operator="="
                    left: Identifier[121,126] name="saved"
                    right: Identifier[129,134] name="Named"
              body[1]: MethodDefinition[139,177] kind="method"
                key: Identifier[139,142] name="run"
                value: FunctionExpression[142,177]
                  body: BlockStatement[145,177]
                    body: ReturnStatement[150,173]
                      argument: BinaryExpression[157,172] operator="==="
                        left: Identifier[157,162] name="saved"
                        right: Identifier[167,172] name="Named"
      body[2]: ReturnStatement[183,196]
        argument: Identifier[190,195] name="saved"
  body[2]: VariableDeclaration[199,219] kind="var"
    declarations: VariableDeclarator[203,218]
      id: Identifier[203,204] name="C"
      init: CallExpression[207,218]
        callee: Identifier[207,216] name="keepClass"
  body[3]: ExpressionStatement[220,280]
    expression: CallExpression[220,279]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments[0]: CallExpression[232,248]
        callee: MemberExpression[232,243]
          object: Identifier[232,238] name="events"
          property: Identifier[239,243] name="join"
        arguments: Literal[244,247] value="|" raw="\"|\""
      arguments[1]: BinaryExpression[250,263] operator="==="
        left: MemberExpression[250,257]
          object: Identifier[250,251] name="C"
          property: Identifier[252,257] name="value"
        right: Identifier[262,263] name="C"
      arguments[2]: CallExpression[265,278]
        callee: MemberExpression[265,276]
          object: NewExpression[265,272]
            callee: Identifier[269,270] name="C"
          property: Identifier[273,276] name="run"
  body[4]: FunctionDeclaration[282,436]
    id: Identifier[291,304] name="throwingClass"
    body: BlockStatement[307,436]
      body[0]: VariableDeclaration[310,320] kind="let"
        declarations: VariableDeclarator[314,319]
          id: Identifier[314,319] name="saved"
      body[1]: VariableDeclaration[322,419] kind="var"
        declarations: VariableDeclarator[326,418]
          id: Identifier[326,332] name="unused"
          init: ClassExpression[335,418]
            id: Identifier[341,346] name="Named"
            body: ClassBody[347,418]
              body: PropertyDefinition[351,415] static
                key: Identifier[358,363] name="value"
                value: SequenceExpression[367,413]
                  expressions[0]: CallExpression[367,387]
                    callee: MemberExpression[367,378]
                      object: Identifier[367,373] name="events"
                      property: Identifier[374,378] name="push"
                    arguments: Literal[379,386] value="throw" raw="\"throw\""
                  expressions[1]: CallExpression[389,398]
                    callee: Identifier[389,396] name="missing"
                  expressions[2]: AssignmentExpression[400,413] operator="="
                    left: Identifier[400,405] name="saved"
                    right: Identifier[408,413] name="Named"
      body[2]: ReturnStatement[421,434]
        argument: Identifier[428,433] name="saved"
  body[5]: TryStatement[437,524]
    block: BlockStatement[441,462]
      body: ExpressionStatement[444,460]
        expression: CallExpression[444,459]
          callee: Identifier[444,457] name="throwingClass"
    handler: CatchClause[463,524]
      param: Identifier[470,475] name="error"
      body: BlockStatement[477,524]
        body: ExpressionStatement[480,522]
          expression: CallExpression[480,521]
            callee: MemberExpression[480,491]
              object: Identifier[480,487] name="console"
              property: Identifier[488,491] name="log"
            arguments[0]: MemberExpression[492,502]
              object: Identifier[492,497] name="error"
              property: Identifier[498,502] name="name"
            arguments[1]: CallExpression[504,520]
              callee: MemberExpression[504,515]
                object: Identifier[504,510] name="events"
                property: Identifier[511,515] name="join"
              arguments: Literal[516,519] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function keepClass() {
  let saved;
  var unused =
    class Named {
      static value=(events.push("static"), saved = Named);
      run() {
        return saved === Named;
      }
    };
  return saved;
}
var C = keepClass();
console.log(events.join("|"), C.value === C, (new C).run());
function throwingClass() {
  let saved;
  var unused =
    class Named {
      static value=(events.push("throw"), missing(), saved = Named);
    };
  return saved;
}
try {
  throwingClass();
} catch (error) {
  console.log(error.name, events.join("|"));
}
```

## prints {"mode":"minify"}: code

```
var events=[];function keepClass(){let saved;var unused=class Named{static value=(events.push("static"),saved=Named);run(){return saved===Named}};return saved}var C=keepClass();console.log(events.join("|"),C.value===C,(new C).run());function throwingClass(){let saved;var unused=class Named{static value=(events.push("throw"),missing(),saved=Named)};return saved}try{throwingClass()}catch(error){console.log(error.name,events.join("|"))}
```

## prints {"mode":"minify","ecma":2022,"compress":{"inline":false},"mangle":false}: code

```
var events=[];function keepClass(){let saved;return class Named{static value=(events.push(`static`),saved=Named);run(){return saved===Named}},saved}var C=keepClass();console.log(events.join(`|`),C.value===C,(new C).run());function throwingClass(){let saved;return class Named{static value=(events.push(`throw`),missing(),saved=Named)},saved}try{throwingClass()}catch(error){console.log(error.name,events.join(`|`))}
```

## prints {"mode":"minify","ecma":2022,"compress":{"inline":false},"mangle":true}: code

```
var events=[];function keepClass(){let e;return class s{static value=(events.push(`static`),e=s);run(){return e===s}},e}var C=keepClass();console.log(events.join(`|`),C.value===C,(new C).run());function throwingClass(){let e;return class s{static value=(events.push(`throw`),missing(),e=s)},e}try{throwingClass()}catch(e){console.log(e.name,events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
var events = [];
function keepClass() {
	let saved;
	var unused = class Named {
		static value = (events.push("static"), saved = Named);
		run() {
			return saved === Named;
		}
	};
	return saved;
}
var C = keepClass();
console.log(events.join("|"), C.value === C, new C().run());

function throwingClass() {
	let saved;
	var unused = class Named {
		static value = (events.push("throw"), missing(), saved = Named);
	};
	return saved;
}
try {
	throwingClass();
} catch (error) {
	console.log(error.name, events.join("|"));
}

```

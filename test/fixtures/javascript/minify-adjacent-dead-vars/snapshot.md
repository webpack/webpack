## tokenizes: tokens

```
if[0,2] ([3,4] false[4,9] )[9,10] {[11,12] var[14,17] name[18,23] =[24,25] name[26,33] .[33,34] name[34,37] ([37,38] string[38,51|39,50]="unreachable" )[51,52] ;[52,53] }[54,55] else[56,60] {[61,62] name[64,71] .[71,72] name[72,75] ([75,76] name[76,81] )[81,82] ;[82,83] }[84,85] if[87,89] ([90,91] true[91,95] )[95,96] {[97,98] name[100,107] .[107,108] name[108,111] ([111,112] name[112,118] )[118,119] ;[119,120] }[121,122] else[123,127] {[128,129] var[131,134] name[135,141] =[142,143] name[144,151] .[151,152] name[152,155] ([155,156] string[156,169|157,168]="unreachable" )[169,170] ;[170,171] }[172,173] if[175,177] ([178,179] name[179,189] .[189,190] name[190,200] )[200,201] {[202,203] var[205,208] name[209,215] =[216,217] name[218,225] .[225,226] name[226,229] ([229,230] string[230,243|231,242]="conditional" )[243,244] ;[244,245] }[246,247] else[248,252] {[253,254] name[256,263] .[263,264] name[264,267] ([267,268] name[268,274] )[274,275] ;[275,276] }[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,297] )[297,298] ;[298,299] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: IfStatement[0,85]
    test: Literal[4,9] value=false raw="false"
    consequent: BlockStatement[11,55]
      body: VariableDeclaration[14,53] kind="var"
        declarations: VariableDeclarator[18,52]
          id: Identifier[18,23] name="first"
          init: CallExpression[26,52]
            callee: MemberExpression[26,37]
              object: Identifier[26,33] name="console"
              property: Identifier[34,37] name="log"
            arguments: Literal[38,51] value="unreachable" raw="\"unreachable\""
    alternate: BlockStatement[61,85]
      body: ExpressionStatement[64,83]
        expression: CallExpression[64,82]
          callee: MemberExpression[64,75]
            object: Identifier[64,71] name="console"
            property: Identifier[72,75] name="log"
          arguments: Identifier[76,81] name="first"
  body[1]: IfStatement[87,173]
    test: Literal[91,95] value=true raw="true"
    consequent: BlockStatement[97,122]
      body: ExpressionStatement[100,120]
        expression: CallExpression[100,119]
          callee: MemberExpression[100,111]
            object: Identifier[100,107] name="console"
            property: Identifier[108,111] name="log"
          arguments: Identifier[112,118] name="second"
    alternate: BlockStatement[128,173]
      body: VariableDeclaration[131,171] kind="var"
        declarations: VariableDeclarator[135,170]
          id: Identifier[135,141] name="second"
          init: CallExpression[144,170]
            callee: MemberExpression[144,155]
              object: Identifier[144,151] name="console"
              property: Identifier[152,155] name="log"
            arguments: Literal[156,169] value="unreachable" raw="\"unreachable\""
  body[2]: IfStatement[175,278]
    test: MemberExpression[179,200]
      object: Identifier[179,189] name="globalThis"
      property: Identifier[190,200] name="takeBranch"
    consequent: BlockStatement[202,247]
      body: VariableDeclaration[205,245] kind="var"
        declarations: VariableDeclarator[209,244]
          id: Identifier[209,215] name="active"
          init: CallExpression[218,244]
            callee: MemberExpression[218,229]
              object: Identifier[218,225] name="console"
              property: Identifier[226,229] name="log"
            arguments: Literal[230,243] value="conditional" raw="\"conditional\""
    alternate: BlockStatement[253,278]
      body: ExpressionStatement[256,276]
        expression: CallExpression[256,275]
          callee: MemberExpression[256,267]
            object: Identifier[256,263] name="console"
            property: Identifier[264,267] name="log"
          arguments: Identifier[268,274] name="active"
  body[3]: ExpressionStatement[279,299]
    expression: CallExpression[279,298]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments: Identifier[291,297] name="active"
```

## prints {"mode":"beautify"}: code

```
if (false) {
  var first = console.log("unreachable");
} else {
  console.log(first);
}

if (true) {
  console.log(second);
} else {
  var second = console.log("unreachable");
}

if (globalThis.takeBranch) {
  var active = console.log("conditional");
} else {
  console.log(active);
}
console.log(active);
```

## prints {"mode":"minify"}: code

```
if(false){var first=console.log("unreachable")}else{console.log(first)}if(true){console.log(second)}else{var second=console.log("unreachable")}if(globalThis.takeBranch){var active=console.log("conditional")}else{console.log(active)}console.log(active);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var first,second;console.log(first),console.log(second);if(globalThis.takeBranch)var active=console.log("conditional");else console.log(active);console.log(active);
```

## prints {"mode":"copy"}: code

```
if (false) {
	var first = console.log("unreachable");
} else {
	console.log(first);
}

if (true) {
	console.log(second);
} else {
	var second = console.log("unreachable");
}

if (globalThis.takeBranch) {
	var active = console.log("conditional");
} else {
	console.log(active);
}
console.log(active);

```

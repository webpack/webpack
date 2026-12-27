## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,23] ,[23,24] name[25,31] ,[31,32] name[33,38] )[38,39] {[40,41] if[43,45] ([46,47] name[47,53] )[53,54] name[55,61] .[61,62] name[62,66] ([66,67] name[67,73] [[73,74] num[74,75] ][75,76] )[76,77] ;[77,78] if[80,82] ([83,84] name[84,89] )[89,90] name[91,97] .[97,98] name[98,102] ([102,103] name[103,108] )[108,109] ;[109,110] }[111,112] const[113,118] name[119,125] =[126,127] [[128,129] ][129,130] ;[130,131] name[132,139] ([139,140] name[140,146] ,[146,147] [[148,149] name[149,156] .[156,157] name[157,160] ([160,161] string[161,168|162,167]="first" )[168,169] ||[170,172] num[173,174] ][174,175] )[175,176] ;[176,177] name[178,185] .[185,186] name[186,189] ([189,190] name[190,196] .[196,197] name[197,201] ([201,202] )[202,203] )[203,204] ;[204,205] ([206,207] function[207,215] ([216,217] name[217,223] )[223,224] {[225,226] name[228,234] =[235,236] name[237,244] .[244,245] name[245,248] ([248,249] string[249,261|250,260]="reassigned" )[261,262] ;[262,263] if[265,267] ([268,269] name[269,275] )[275,276] name[277,284] .[284,285] name[285,288] ([288,289] name[289,295] [[295,296] num[296,297] ][297,298] )[298,299] ;[299,300] }[301,302] )[302,303] ([303,304] [[304,305] num[305,306] ][306,307] )[307,308] ;[308,309] ([310,311] function[311,319] ([320,321] name[321,327] )[327,328] {[329,330] name[332,341] [[341,342] num[342,343] ][343,344] =[345,346] null[347,351] ;[351,352] if[354,356] ([357,358] name[358,364] )[364,365] name[366,373] .[373,374] name[374,377] ([377,378] name[378,384] [[384,385] num[385,386] ][386,387] )[387,388] ;[388,389] }[390,391] )[391,392] ([392,393] [[393,394] num[394,395] ][395,396] )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body[0]: FunctionDeclaration[0,112]
    id: Identifier[9,16] name="install"
    params[0]: Identifier[17,23] name="target"
    params[1]: Identifier[25,31] name="values"
    params[2]: Identifier[33,38] name="extra"
    body: BlockStatement[40,112]
      body[0]: IfStatement[43,78]
        test: Identifier[47,53] name="values"
        consequent: ExpressionStatement[55,78]
          expression: CallExpression[55,77]
            callee: MemberExpression[55,66]
              object: Identifier[55,61] name="target"
              property: Identifier[62,66] name="push"
            arguments: MemberExpression[67,76] computed
              object: Identifier[67,73] name="values"
              property: Literal[74,75] value=0 raw="0"
      body[1]: IfStatement[80,110]
        test: Identifier[84,89] name="extra"
        consequent: ExpressionStatement[91,110]
          expression: CallExpression[91,109]
            callee: MemberExpression[91,102]
              object: Identifier[91,97] name="target"
              property: Identifier[98,102] name="push"
            arguments: Identifier[103,108] name="extra"
  body[1]: VariableDeclaration[113,131] kind="const"
    declarations: VariableDeclarator[119,130]
      id: Identifier[119,125] name="target"
      init: ArrayExpression[128,130]
  body[2]: ExpressionStatement[132,177]
    expression: CallExpression[132,176]
      callee: Identifier[132,139] name="install"
      arguments[0]: Identifier[140,146] name="target"
      arguments[1]: ArrayExpression[148,175]
        elements: LogicalExpression[149,174] operator="||"
          left: CallExpression[149,169]
            callee: MemberExpression[149,160]
              object: Identifier[149,156] name="console"
              property: Identifier[157,160] name="log"
            arguments: Literal[161,168] value="first" raw="\"first\""
          right: Literal[173,174] value=7 raw="7"
  body[3]: ExpressionStatement[178,205]
    expression: CallExpression[178,204]
      callee: MemberExpression[178,189]
        object: Identifier[178,185] name="console"
        property: Identifier[186,189] name="log"
      arguments: CallExpression[190,203]
        callee: MemberExpression[190,201]
          object: Identifier[190,196] name="target"
          property: Identifier[197,201] name="join"
  body[4]: ExpressionStatement[206,309]
    expression: CallExpression[206,308]
      callee: FunctionExpression[207,302]
        params: Identifier[217,223] name="values"
        body: BlockStatement[225,302]
          body[0]: ExpressionStatement[228,263]
            expression: AssignmentExpression[228,262] operator="="
              left: Identifier[228,234] name="values"
              right: CallExpression[237,262]
                callee: MemberExpression[237,248]
                  object: Identifier[237,244] name="console"
                  property: Identifier[245,248] name="log"
                arguments: Literal[249,261] value="reassigned" raw="\"reassigned\""
          body[1]: IfStatement[265,300]
            test: Identifier[269,275] name="values"
            consequent: ExpressionStatement[277,300]
              expression: CallExpression[277,299]
                callee: MemberExpression[277,288]
                  object: Identifier[277,284] name="console"
                  property: Identifier[285,288] name="log"
                arguments: MemberExpression[289,298] computed
                  object: Identifier[289,295] name="values"
                  property: Literal[296,297] value=0 raw="0"
      arguments: ArrayExpression[304,307]
        elements: Literal[305,306] value=1 raw="1"
  body[5]: ExpressionStatement[310,398]
    expression: CallExpression[310,397]
      callee: FunctionExpression[311,391]
        params: Identifier[321,327] name="values"
        body: BlockStatement[329,391]
          body[0]: ExpressionStatement[332,352]
            expression: AssignmentExpression[332,351] operator="="
              left: MemberExpression[332,344] computed
                object: Identifier[332,341] name="arguments"
                property: Literal[342,343] value=0 raw="0"
              right: Literal[347,351] raw="null"
          body[1]: IfStatement[354,389]
            test: Identifier[358,364] name="values"
            consequent: ExpressionStatement[366,389]
              expression: CallExpression[366,388]
                callee: MemberExpression[366,377]
                  object: Identifier[366,373] name="console"
                  property: Identifier[374,377] name="log"
                arguments: MemberExpression[378,387] computed
                  object: Identifier[378,384] name="values"
                  property: Literal[385,386] value=0 raw="0"
      arguments: ArrayExpression[393,396]
        elements: Literal[394,395] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function install(target, values, extra) {
  if (values) target.push(values[0]);
  if (extra) target.push(extra);
}
const target = [];
install(target, [console.log("first") || 7]);
console.log(target.join());
(
  function (values) {
    values = console.log("reassigned");
    if (values) console.log(values[0]);
  }
)([1]);
(
  function (values) {
    arguments[0] = null;
    if (values) console.log(values[0]);
  }
)([2]);
```

## prints {"mode":"minify"}: code

```
function install(target,values,extra){if(values)target.push(values[0]);if(extra)target.push(extra)}const target=[];install(target,[console.log("first")||7]);console.log(target.join());(function(values){values=console.log("reassigned");if(values)console.log(values[0])})([1]);(function(values){arguments[0]=null;if(values)console.log(values[0])})([2]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
let target=[];!function(target,values){target.push(values[0])}(target,[console.log(`first`)||7]),console.log(target.join()),function(values){if(values=console.log(`reassigned`))console.log(values[0])}([1]),function(values){arguments[0]=null,values&&console.log(values[0])}([2]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020}: code

```
let target=[];!function(o,n){o.push(n[0])}(target,[console.log(`first`)||7]),console.log(target.join()),function(o){if(o=console.log(`reassigned`))console.log(o[0])}([1]),function(o){arguments[0]=null,o&&console.log(o[0])}([2]);
```

## prints {"mode":"copy"}: code

```
function install(target, values, extra) {
	if (values) target.push(values[0]);
	if (extra) target.push(extra);
}
const target = [];
install(target, [console.log("first") || 7]);
console.log(target.join());
(function (values) {
	values = console.log("reassigned");
	if (values) console.log(values[0]);
})([1]);
(function (values) {
	arguments[0] = null;
	if (values) console.log(values[0]);
})([2]);

```

## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] }[18,19] name[20,27] .[27,28] name[28,31] ([31,32] typeof[32,38] name[39,44] )[44,45] ;[45,46] name[47,54] .[54,55] name[55,58] ([58,59] !/~[59,60] typeof[60,66] name[67,74] ,[74,75] string[76,78|77,77]="" ==/!=/===/!==[79,81] typeof[82,88] name[89,96] ,[96,97] string[98,106|99,105]="stirng" ==/!=/===/!==[107,110] typeof[111,117] name[118,122] )[122,123] ;[123,124] name[125,132] .[132,133] name[133,136] ([136,137] string[137,145|138,144]="number" ==/!=/===/!==[146,148] typeof[149,155] name[156,163] ,[163,164] string[165,173|166,172]="stirng" ==/!=/===/!==[174,176] typeof[177,183] name[184,190] ([190,191] num[191,192] )[192,193] )[193,194] ;[194,195] name[196,203] .[203,204] name[204,207] ([207,208] typeof[208,214] [[215,216] function[216,224] ([225,226] )[226,227] {[228,229] }[229,230] ][230,231] [[231,232] num[232,233] ][233,234] ,[234,235] typeof[236,242] [[243,244] {[244,245] }[245,246] ,[246,247] num[248,249] ][249,250] [[250,251] num[251,252] ][252,253] ,[253,254] typeof[255,261] [[262,263] num[263,264] ][264,265] [[265,266] num[266,267] ][267,268] )[268,269] ;[269,270] try[271,274] {[275,276] name[278,285] .[285,286] name[286,289] ([289,290] !/~[290,291] typeof[291,297] name[298,302] ,[302,303] string[304,306|305,305]="" ==/!=/===/!==[307,309] typeof[310,316] name[317,321] )[321,322] ;[322,323] }[324,325] catch[326,331] ([332,333] name[333,338] )[338,339] {[340,341] name[343,350] .[350,351] name[351,354] ([354,355] name[355,360] .[360,361] name[361,365] )[365,366] ;[366,367] }[368,369] name[370,373] name[374,378] =[379,380] num[381,382] ;[382,383] comment[384,453|386,453|384,386]// function[454,462] name[463,478] ([478,479] name[479,480] =[481,482] !/~[483,484] typeof[484,490] name[491,492] ,[492,493] name[494,495] )[495,496] {[497,498] return[500,506] name[507,508] ;[508,509] }[510,511] function[512,520] name[521,544] ([544,545] name[545,546] =[547,548] string[549,551|550,550]="" ==/!=/===/!==[552,554] typeof[555,561] name[562,563] ,[563,564] name[565,566] )[566,567] {[568,569] return[571,577] name[578,579] ;[579,580] }[581,582] try[583,586] {[587,588] name[590,597] .[597,598] name[598,601] ([601,602] name[602,617] ([617,618] )[618,619] )[619,620] ;[620,621] }[622,623] catch[624,629] ([630,631] name[631,632] )[632,633] {[634,635] name[637,644] .[644,645] name[645,648] ([648,649] name[649,650] .[650,651] name[651,655] )[655,656] ;[656,657] }[658,659] try[660,663] {[664,665] name[667,674] .[674,675] name[675,678] ([678,679] name[679,702] ([702,703] )[703,704] )[704,705] ;[705,706] }[707,708] catch[709,714] ([715,716] name[716,717] )[717,718] {[719,720] name[722,729] .[729,730] name[730,733] ([733,734] name[734,735] .[735,736] name[736,740] )[740,741] ;[741,742] }[743,744] end=745
```

## parses: tree

```
Program[0,745] sourceType="module"
  body[0]: FunctionDeclaration[0,19]
    id: Identifier[9,14] name="moved"
    body: BlockStatement[17,19]
  body[1]: ExpressionStatement[20,46]
    expression: CallExpression[20,45]
      callee: MemberExpression[20,31]
        object: Identifier[20,27] name="console"
        property: Identifier[28,31] name="log"
      arguments: UnaryExpression[32,44] prefix operator="typeof"
        argument: Identifier[39,44] name="moved"
  body[2]: ExpressionStatement[47,124]
    expression: CallExpression[47,123]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments[0]: UnaryExpression[59,74] prefix operator="!"
        argument: UnaryExpression[60,74] prefix operator="typeof"
          argument: Identifier[67,74] name="missing"
      arguments[1]: BinaryExpression[76,96] operator="=="
        left: Literal[76,78] raw="\"\""
        right: UnaryExpression[82,96] prefix operator="typeof"
          argument: Identifier[89,96] name="missing"
      arguments[2]: BinaryExpression[98,122] operator="!=="
        left: Literal[98,106] value="stirng" raw="\"stirng\""
        right: UnaryExpression[111,122] prefix operator="typeof"
          argument: Identifier[118,122] name="Math"
  body[3]: ExpressionStatement[125,195]
    expression: CallExpression[125,194]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments[0]: BinaryExpression[137,163] operator="=="
        left: Literal[137,145] value="number" raw="\"number\""
        right: UnaryExpression[149,163] prefix operator="typeof"
          argument: Identifier[156,163] name="missing"
      arguments[1]: BinaryExpression[165,193] operator="=="
        left: Literal[165,173] value="stirng" raw="\"stirng\""
        right: UnaryExpression[177,193] prefix operator="typeof"
          argument: CallExpression[184,193]
            callee: Identifier[184,190] name="String"
            arguments: Literal[191,192] value=1 raw="1"
  body[4]: ExpressionStatement[196,270]
    expression: CallExpression[196,269]
      callee: MemberExpression[196,207]
        object: Identifier[196,203] name="console"
        property: Identifier[204,207] name="log"
      arguments[0]: UnaryExpression[208,234] prefix operator="typeof"
        argument: MemberExpression[215,234] computed
          object: ArrayExpression[215,231]
            elements: FunctionExpression[216,230]
              body: BlockStatement[228,230]
          property: Literal[232,233] value=0 raw="0"
      arguments[1]: UnaryExpression[236,253] prefix operator="typeof"
        argument: MemberExpression[243,253] computed
          object: ArrayExpression[243,250]
            elements[0]: ObjectExpression[244,246]
            elements[1]: Literal[248,249] value=1 raw="1"
          property: Literal[251,252] value=0 raw="0"
      arguments[2]: UnaryExpression[255,268] prefix operator="typeof"
        argument: MemberExpression[262,268] computed
          object: ArrayExpression[262,265]
            elements: Literal[263,264] value=1 raw="1"
          property: Literal[266,267] value=0 raw="0"
  body[5]: TryStatement[271,369]
    block: BlockStatement[275,325]
      body: ExpressionStatement[278,323]
        expression: CallExpression[278,322]
          callee: MemberExpression[278,289]
            object: Identifier[278,285] name="console"
            property: Identifier[286,289] name="log"
          arguments[0]: UnaryExpression[290,302] prefix operator="!"
            argument: UnaryExpression[291,302] prefix operator="typeof"
              argument: Identifier[298,302] name="late"
          arguments[1]: BinaryExpression[304,321] operator="=="
            left: Literal[304,306] raw="\"\""
            right: UnaryExpression[310,321] prefix operator="typeof"
              argument: Identifier[317,321] name="late"
    handler: CatchClause[326,369]
      param: Identifier[333,338] name="error"
      body: BlockStatement[340,369]
        body: ExpressionStatement[343,367]
          expression: CallExpression[343,366]
            callee: MemberExpression[343,354]
              object: Identifier[343,350] name="console"
              property: Identifier[351,354] name="log"
            arguments: MemberExpression[355,365]
              object: Identifier[355,360] name="error"
              property: Identifier[361,365] name="name"
  body[6]: VariableDeclaration[370,383] kind="let"
    declarations: VariableDeclarator[374,382]
      id: Identifier[374,378] name="late"
      init: Literal[381,382] value=1 raw="1"
  body[7]: FunctionDeclaration[454,511]
    id: Identifier[463,478] name="beforeParameter"
    params[0]: AssignmentPattern[479,492]
      left: Identifier[479,480] name="a"
      right: UnaryExpression[483,492] prefix operator="!"
        argument: UnaryExpression[484,492] prefix operator="typeof"
          argument: Identifier[491,492] name="b"
    params[1]: Identifier[494,495] name="b"
    body: BlockStatement[497,511]
      body: ReturnStatement[500,509]
        argument: Identifier[507,508] name="a"
  body[8]: FunctionDeclaration[512,582]
    id: Identifier[521,544] name="comparesBeforeParameter"
    params[0]: AssignmentPattern[545,563]
      left: Identifier[545,546] name="a"
      right: BinaryExpression[549,563] operator="=="
        left: Literal[549,551] raw="\"\""
        right: UnaryExpression[555,563] prefix operator="typeof"
          argument: Identifier[562,563] name="b"
    params[1]: Identifier[565,566] name="b"
    body: BlockStatement[568,582]
      body: ReturnStatement[571,580]
        argument: Identifier[578,579] name="a"
  body[9]: TryStatement[583,659]
    block: BlockStatement[587,623]
      body: ExpressionStatement[590,621]
        expression: CallExpression[590,620]
          callee: MemberExpression[590,601]
            object: Identifier[590,597] name="console"
            property: Identifier[598,601] name="log"
          arguments: CallExpression[602,619]
            callee: Identifier[602,617] name="beforeParameter"
    handler: CatchClause[624,659]
      param: Identifier[631,632] name="e"
      body: BlockStatement[634,659]
        body: ExpressionStatement[637,657]
          expression: CallExpression[637,656]
            callee: MemberExpression[637,648]
              object: Identifier[637,644] name="console"
              property: Identifier[645,648] name="log"
            arguments: MemberExpression[649,655]
              object: Identifier[649,650] name="e"
              property: Identifier[651,655] name="name"
  body[10]: TryStatement[660,744]
    block: BlockStatement[664,708]
      body: ExpressionStatement[667,706]
        expression: CallExpression[667,705]
          callee: MemberExpression[667,678]
            object: Identifier[667,674] name="console"
            property: Identifier[675,678] name="log"
          arguments: CallExpression[679,704]
            callee: Identifier[679,702] name="comparesBeforeParameter"
    handler: CatchClause[709,744]
      param: Identifier[716,717] name="e"
      body: BlockStatement[719,744]
        body: ExpressionStatement[722,742]
          expression: CallExpression[722,741]
            callee: MemberExpression[722,733]
              object: Identifier[722,729] name="console"
              property: Identifier[730,733] name="log"
            arguments: MemberExpression[734,740]
              object: Identifier[734,735] name="e"
              property: Identifier[736,740] name="name"
```

## prints {"mode":"beautify"}: code

```
function moved() {}
console.log(typeof moved);
console.log(!typeof missing, "" == typeof missing, "stirng" !== typeof Math);
console.log("number" == typeof missing, "stirng" == typeof String(1));
console.log(typeof [function () {}][0], typeof [{}, 1][0], typeof [1][0]);
try {
  console.log(!typeof late, "" == typeof late);
} catch (error) {
  console.log(error.name);
}
let late = 1;
function beforeParameter(a = !typeof b, b) {
  return a;
}
function comparesBeforeParameter(a = "" == typeof b, b) {
  return a;
}
try {
  console.log(beforeParameter());
} catch (e) {
  console.log(e.name);
}
try {
  console.log(comparesBeforeParameter());
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
function moved(){}console.log(typeof moved);console.log(!typeof missing,""==typeof missing,"stirng"!==typeof Math);console.log("number"==typeof missing,"stirng"==typeof String(1));console.log(typeof[function(){}][0],typeof[{},1][0],typeof[1][0]);try{console.log(!typeof late,""==typeof late)}catch(error){console.log(error.name)}let late=1;function beforeParameter(a=!typeof b,b){return a}function comparesBeforeParameter(a=""==typeof b,b){return a}try{console.log(beforeParameter())}catch(e){console.log(e.name)}try{console.log(comparesBeforeParameter())}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2,"pure_conversions":false},"mangle":{"toplevel":true}}: code

```
console.log("function"),console.log(!1,!1,!0),console.log("number"==typeof missing,!1),console.log("function","object","number");try{console.log(!typeof r,""==typeof r)}catch(r){console.log(r.name)}let r=1;try{console.log(function(r=!typeof o,o){return r}())}catch(r){console.log(r.name)}try{console.log(function(r=""==typeof o,o){return r}())}catch(r){console.log(r.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function moved(){}console.log(typeof moved),console.log(!1,!1,!0),console.log("number"==typeof missing,!1),console.log("function","object","number");try{console.log(!typeof late,""==typeof late)}catch(error){console.log(error.name)}let late=1;function beforeParameter(a=!typeof b,b){return a}function comparesBeforeParameter(a=""==typeof b,b){return a}try{console.log(beforeParameter())}catch(e){console.log(e.name)}try{console.log(comparesBeforeParameter())}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log("function"),console.log(!1,!1,!0),console.log("number"==typeof missing,!1),console.log("function","object","number");try{console.log(!typeof late,""==typeof late)}catch(error){console.log(error.name)}let late=1;function beforeParameter(a=!typeof b,b){return a}function comparesBeforeParameter(a=""==typeof b,b){return a}try{console.log(beforeParameter())}catch(e){console.log(e.name)}try{console.log(comparesBeforeParameter())}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
function moved() {}
console.log(typeof moved);
console.log(!typeof missing, "" == typeof missing, "stirng" !== typeof Math);
console.log("number" == typeof missing, "stirng" == typeof String(1));
console.log(typeof [function () {}][0], typeof [{}, 1][0], typeof [1][0]);
try {
	console.log(!typeof late, "" == typeof late);
} catch (error) {
	console.log(error.name);
}
let late = 1;
// A later parameter is uninitialized while a default before it runs.
function beforeParameter(a = !typeof b, b) {
	return a;
}
function comparesBeforeParameter(a = "" == typeof b, b) {
	return a;
}
try {
	console.log(beforeParameter());
} catch (e) {
	console.log(e.name);
}
try {
	console.log(comparesBeforeParameter());
} catch (e) {
	console.log(e.name);
}

```

## tokenizes: tokens

```
comment[0,71|2,71|0,2]// name[72,79] .[79,80] name[80,83] ([83,84] regexp[84,88|85,86|87,88]=/a/g .[88,89] name[89,95] ,[95,96] regexp[97,101|98,99|100,101]=/a/i .[101,102] name[102,112] ,[112,113] regexp[114,118|115,116|117,118]=/a/m .[118,119] name[119,128] ,[128,129] regexp[130,133|131,132]=/a/ .[133,134] name[134,140] )[140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] regexp[155,159|156,157|158,159]=/a/g [[159,160] string[160,168|161,167]="global" ][168,169] ,[169,170] !/~[171,172] regexp[172,175|173,174]=/a/ .[175,176] name[176,182] ,[182,183] regexp[184,188|185,186|187,188]=/a/g .[188,189] name[189,195] ?[196,197] num[198,199] :[200,201] num[202,203] )[203,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] regexp[218,222|219,220|221,222]=/a/g .[222,223] name[223,229] .[229,230] name[230,238] ([238,239] )[239,240] ,[240,241] typeof[242,248] regexp[249,253|250,251|252,253]=/a/i .[253,254] name[254,264] )[264,265] ;[265,266] comment[267,320|269,320|267,269]// name[321,328] .[328,329] name[329,332] ([332,333] regexp[333,337|334,335|336,337]=/a/y .[337,338] name[338,344] ,[344,345] regexp[346,350|347,348|349,350]=/a/g .[350,351] name[351,356] )[356,357] ;[357,358] var[359,362] name[363,365] =[366,367] regexp[368,372|369,370|371,372]=/a/g ;[372,373] name[374,381] .[381,382] name[382,385] ([385,386] name[386,388] .[388,389] name[389,395] )[395,396] ;[396,397] end=398
```

## parses: tree

```
Program[0,398] sourceType="module"
  body[0]: ExpressionStatement[72,142]
    expression: CallExpression[72,141]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments[0]: MemberExpression[84,95]
        object: Literal[84,88] raw="/a/g"
        property: Identifier[89,95] name="global"
      arguments[1]: MemberExpression[97,112]
        object: Literal[97,101] raw="/a/i"
        property: Identifier[102,112] name="ignoreCase"
      arguments[2]: MemberExpression[114,128]
        object: Literal[114,118] raw="/a/m"
        property: Identifier[119,128] name="multiline"
      arguments[3]: MemberExpression[130,140]
        object: Literal[130,133] raw="/a/"
        property: Identifier[134,140] name="global"
  body[1]: ExpressionStatement[143,205]
    expression: CallExpression[143,204]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments[0]: MemberExpression[155,169] computed
        object: Literal[155,159] raw="/a/g"
        property: Literal[160,168] value="global" raw="\"global\""
      arguments[1]: UnaryExpression[171,182] prefix operator="!"
        argument: MemberExpression[172,182]
          object: Literal[172,175] raw="/a/"
          property: Identifier[176,182] name="global"
      arguments[2]: ConditionalExpression[184,203]
        test: MemberExpression[184,195]
          object: Literal[184,188] raw="/a/g"
          property: Identifier[189,195] name="global"
        consequent: Literal[198,199] value=1 raw="1"
        alternate: Literal[202,203] value=2 raw="2"
  body[2]: ExpressionStatement[206,266]
    expression: CallExpression[206,265]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments[0]: CallExpression[218,240]
        callee: MemberExpression[218,238]
          object: MemberExpression[218,229]
            object: Literal[218,222] raw="/a/g"
            property: Identifier[223,229] name="global"
          property: Identifier[230,238] name="toString"
      arguments[1]: UnaryExpression[242,264] prefix operator="typeof"
        argument: MemberExpression[249,264]
          object: Literal[249,253] raw="/a/i"
          property: Identifier[254,264] name="ignoreCase"
  body[3]: ExpressionStatement[321,358]
    expression: CallExpression[321,357]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments[0]: MemberExpression[333,344]
        object: Literal[333,337] raw="/a/y"
        property: Identifier[338,344] name="sticky"
      arguments[1]: MemberExpression[346,356]
        object: Literal[346,350] raw="/a/g"
        property: Identifier[351,356] name="flags"
  body[4]: VariableDeclaration[359,373] kind="var"
    declarations: VariableDeclarator[363,372]
      id: Identifier[363,365] name="re"
      init: Literal[368,372] raw="/a/g"
  body[5]: ExpressionStatement[374,397]
    expression: CallExpression[374,396]
      callee: MemberExpression[374,385]
        object: Identifier[374,381] name="console"
        property: Identifier[382,385] name="log"
      arguments: MemberExpression[386,395]
        object: Identifier[386,388] name="re"
        property: Identifier[389,395] name="global"
```

## prints {"mode":"beautify"}: code

```
console.log(/a/g.global, /a/i.ignoreCase, /a/m.multiline, /a/.global);
console.log(/a/g["global"], !/a/.global, /a/g.global ? 1 : 2);
console.log(/a/g.global.toString(), typeof /a/i.ignoreCase);
console.log(/a/y.sticky, /a/g.flags);
var re = /a/g;
console.log(re.global);
```

## prints {"mode":"minify"}: code

```
console.log(/a/g.global,/a/i.ignoreCase,/a/m.multiline,/a/.global);console.log(/a/g["global"],!/a/.global,/a/g.global?1:2);console.log(/a/g.global.toString(),typeof/a/i.ignoreCase);console.log(/a/y.sticky,/a/g.flags);var re=/a/g;console.log(re.global);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0,!0,!0,!1),console.log(!0,!0,1),console.log("true",typeof!0),console.log(/a/y.sticky,/a/g.flags),console.log(!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(!0,!0,!0,!1),console.log(!0,!0,1),console.log("true",typeof!0),console.log(/a/y.sticky,/a/g.flags);var re=/a/g;console.log(re.global);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
console.log(!0,!0,!0,!1),console.log(!0,!0,1),console.log("true",typeof!0),console.log(!0,"g");var re=/a/g;console.log(re.global);
```

## prints {"mode":"copy"}: code

```
// A regular expression literal's third-edition flags read as booleans.
console.log(/a/g.global, /a/i.ignoreCase, /a/m.multiline, /a/.global);
console.log(/a/g["global"], !/a/.global, /a/g.global ? 1 : 2);
console.log(/a/g.global.toString(), typeof /a/i.ignoreCase);
// A later edition's flag, or a name's, stays a read.
console.log(/a/y.sticky, /a/g.flags);
var re = /a/g;
console.log(re.global);

```

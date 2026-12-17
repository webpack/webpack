## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] ([21,22] name[22,23] )[23,24] {[25,26] return[28,34] name[35,36] +/-[37,38] string[39,44|40,43]="ING" ;[44,45] var[47,50] name[51,52] ;[52,53] }[54,55] ([55,56] string[56,62|57,61]="PASS" )[62,63] )[63,64] ;[64,65] name[66,73] .[73,74] name[74,77] ([77,78] function[78,86] ([87,88] name[88,89] )[89,90] {[91,92] var[94,97] name[98,99] ;[99,100] return[102,108] name[109,110] +/-[111,112] num[113,114] ;[114,115] }[116,117] ([117,118] num[118,119] )[119,120] )[120,121] ;[121,122] name[123,130] .[130,131] name[131,134] ([134,135] function[135,143] ([144,145] name[145,146] )[146,147] {[148,149] var[151,154] name[155,156] =[157,158] num[159,160] ;[160,161] return[163,169] name[170,171] +/-[172,173] string[174,177|175,176]="!" ;[177,178] }[179,180] ([180,181] string[181,187|182,186]="kept" )[187,188] )[188,189] ;[189,190] name[191,198] .[198,199] name[199,202] ([202,203] function[203,211] ([212,213] name[213,214] )[214,215] {[216,217] for[219,222] ([223,224] var[224,227] name[228,229] in[230,232] {[233,234] name[235,236] :[236,237] num[238,239] }[240,241] )[241,242] ;[242,243] return[245,251] name[252,253] ;[253,254] }[255,256] ([256,257] string[257,263|258,262]="kept" )[263,264] )[264,265] ;[265,266] name[267,274] .[274,275] name[275,278] ([278,279] function[279,287] ([288,289] name[289,290] )[290,291] {[292,293] name[295,296] =[297,298] num[299,300] ;[300,301] return[303,309] name[310,311] ;[311,312] var[314,317] name[318,319] ;[319,320] }[321,322] ([322,323] string[323,329|324,328]="kept" )[329,330] )[330,331] ;[331,332] name[333,340] .[340,341] name[341,344] ([344,345] function[345,353] ([354,355] name[355,356] )[356,357] {[358,359] name[361,370] [[370,371] num[371,372] ][372,373] =[374,375] string[376,381|377,380]="set" ;[381,382] return[384,390] name[391,392] ;[392,393] var[395,398] name[399,400] ;[400,401] }[402,403] ([403,404] string[404,410|405,409]="kept" )[410,411] )[411,412] ;[412,413] end=414
```

## parses: tree

```
Program[0,414] sourceType="module"
  body[0]: ExpressionStatement[0,65]
    expression: CallExpression[0,64]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,63]
        callee: FunctionExpression[12,55]
          params: Identifier[22,23] name="b"
          body: BlockStatement[25,55]
            body[0]: ReturnStatement[28,45]
              argument: BinaryExpression[35,44] operator="+"
                left: Identifier[35,36] name="b"
                right: Literal[39,44] value="ING" raw="\"ING\""
            body[1]: VariableDeclaration[47,53] kind="var"
              declarations: VariableDeclarator[51,52]
                id: Identifier[51,52] name="b"
        arguments: Literal[56,62] value="PASS" raw="\"PASS\""
  body[1]: ExpressionStatement[66,122]
    expression: CallExpression[66,121]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments: CallExpression[78,120]
        callee: FunctionExpression[78,117]
          params: Identifier[88,89] name="c"
          body: BlockStatement[91,117]
            body[0]: VariableDeclaration[94,100] kind="var"
              declarations: VariableDeclarator[98,99]
                id: Identifier[98,99] name="c"
            body[1]: ReturnStatement[102,115]
              argument: BinaryExpression[109,114] operator="+"
                left: Identifier[109,110] name="c"
                right: Literal[113,114] value=1 raw="1"
        arguments: Literal[118,119] value=2 raw="2"
  body[2]: ExpressionStatement[123,190]
    expression: CallExpression[123,189]
      callee: MemberExpression[123,134]
        object: Identifier[123,130] name="console"
        property: Identifier[131,134] name="log"
      arguments: CallExpression[135,188]
        callee: FunctionExpression[135,180]
          params: Identifier[145,146] name="d"
          body: BlockStatement[148,180]
            body[0]: VariableDeclaration[151,161] kind="var"
              declarations: VariableDeclarator[155,160]
                id: Identifier[155,156] name="d"
                init: Literal[159,160] value=1 raw="1"
            body[1]: ReturnStatement[163,178]
              argument: BinaryExpression[170,177] operator="+"
                left: Identifier[170,171] name="d"
                right: Literal[174,177] value="!" raw="\"!\""
        arguments: Literal[181,187] value="kept" raw="\"kept\""
  body[3]: ExpressionStatement[191,266]
    expression: CallExpression[191,265]
      callee: MemberExpression[191,202]
        object: Identifier[191,198] name="console"
        property: Identifier[199,202] name="log"
      arguments: CallExpression[203,264]
        callee: FunctionExpression[203,256]
          params: Identifier[213,214] name="e"
          body: BlockStatement[216,256]
            body[0]: ForInStatement[219,243]
              left: VariableDeclaration[224,229] kind="var"
                declarations: VariableDeclarator[228,229]
                  id: Identifier[228,229] name="e"
              right: ObjectExpression[233,241]
                properties: Property[235,239] kind="init"
                  key: Identifier[235,236] name="x"
                  value: Literal[238,239] value=1 raw="1"
              body: EmptyStatement[242,243]
            body[1]: ReturnStatement[245,254]
              argument: Identifier[252,253] name="e"
        arguments: Literal[257,263] value="kept" raw="\"kept\""
  body[4]: ExpressionStatement[267,332]
    expression: CallExpression[267,331]
      callee: MemberExpression[267,278]
        object: Identifier[267,274] name="console"
        property: Identifier[275,278] name="log"
      arguments: CallExpression[279,330]
        callee: FunctionExpression[279,322]
          params: Identifier[289,290] name="f"
          body: BlockStatement[292,322]
            body[0]: ExpressionStatement[295,301]
              expression: AssignmentExpression[295,300] operator="="
                left: Identifier[295,296] name="f"
                right: Literal[299,300] value=3 raw="3"
            body[1]: ReturnStatement[303,312]
              argument: Identifier[310,311] name="f"
            body[2]: VariableDeclaration[314,320] kind="var"
              declarations: VariableDeclarator[318,319]
                id: Identifier[318,319] name="f"
        arguments: Literal[323,329] value="kept" raw="\"kept\""
  body[5]: ExpressionStatement[333,413]
    expression: CallExpression[333,412]
      callee: MemberExpression[333,344]
        object: Identifier[333,340] name="console"
        property: Identifier[341,344] name="log"
      arguments: CallExpression[345,411]
        callee: FunctionExpression[345,403]
          params: Identifier[355,356] name="g"
          body: BlockStatement[358,403]
            body[0]: ExpressionStatement[361,382]
              expression: AssignmentExpression[361,381] operator="="
                left: MemberExpression[361,373] computed
                  object: Identifier[361,370] name="arguments"
                  property: Literal[371,372] value=0 raw="0"
                right: Literal[376,381] value="set" raw="\"set\""
            body[1]: ReturnStatement[384,393]
              argument: Identifier[391,392] name="g"
            body[2]: VariableDeclaration[395,401] kind="var"
              declarations: VariableDeclarator[399,400]
                id: Identifier[399,400] name="g"
        arguments: Literal[404,410] value="kept" raw="\"kept\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (b) {
    return b + "ING";
    var b;
  }("PASS")
);
console.log(
  function (c) {
    var c;
    return c + 1;
  }(2)
);
console.log(
  function (d) {
    var d = 1;
    return d + "!";
  }("kept")
);
console.log(
  function (e) {
    for (var e in { x: 1 }) ;
    return e;
  }("kept")
);
console.log(
  function (f) {
    f = 3;
    return f;
    var f;
  }("kept")
);
console.log(
  function (g) {
    arguments[0] = "set";
    return g;
    var g;
  }("kept")
);
```

## prints {"mode":"minify"}: code

```
console.log(function(b){return b+"ING";var b}("PASS"));console.log(function(c){var c;return c+1}(2));console.log(function(d){var d=1;return d+"!"}("kept"));console.log(function(e){for(var e in{x:1});return e}("kept"));console.log(function(f){f=3;return f;var f}("kept"));console.log(function(g){arguments[0]="set";return g;var g}("kept"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log("PASSING"),console.log(3),console.log("1!"),console.log(function(n){for(var n in{x:1});return n}("kept")),console.log(3),console.log(function(n){return arguments[0]="set",n}("kept"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("PASSING"),console.log(3),console.log("1!"),console.log(function(e){for(var e in{x:1});return e}("kept")),console.log(3),console.log(function(g){return arguments[0]="set",g}("kept"));
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log(function(){return"PASSING"}()),console.log(function(){return 3}()),console.log(function(){return"1!"}()),console.log(function(e){for(var e in{x:1});return e}("kept")),console.log(function(f){return 3}()),console.log(function(g){return arguments[0]="set",g}("kept"));
```

## prints {"mode":"copy"}: code

```
console.log(function (b) {
	return b + "ING";
	var b;
}("PASS"));
console.log(function (c) {
	var c;
	return c + 1;
}(2));
console.log(function (d) {
	var d = 1;
	return d + "!";
}("kept"));
console.log(function (e) {
	for (var e in { x: 1 });
	return e;
}("kept"));
console.log(function (f) {
	f = 3;
	return f;
	var f;
}("kept"));
console.log(function (g) {
	arguments[0] = "set";
	return g;
	var g;
}("kept"));

```

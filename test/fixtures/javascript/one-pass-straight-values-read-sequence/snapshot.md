## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,126|77,126|75,77]// var[127,130] name[131,132] ,[132,133] name[135,136] ,[136,137] name[139,140] =[141,142] ([143,144] ([144,145] name[145,146] =[147,148] num[149,151] )[151,152] ,[152,153] ([154,155] name[155,156] =[157,158] num[159,161] )[161,162] ,[162,163] num[164,166] )[166,167] ;[167,168] name[169,176] .[176,177] name[177,180] ([180,181] name[181,182] ==/!=/===/!==[183,186] name[187,188] ,[188,189] name[190,191] ==/!=/===/!==[192,195] name[196,197] ,[197,198] name[199,200] ==/!=/===/!==[201,204] name[205,206] )[206,207] ;[207,208] function[209,217] name[218,222] ([222,223] name[223,224] )[224,225] {[226,227] var[229,232] name[233,234] ,[234,235] name[238,239] =[240,241] ([242,243] ([243,244] name[244,245] =[246,247] num[248,249] )[249,250] ,[250,251] name[252,253] )[253,254] ;[254,255] if[257,259] ([260,261] ([261,262] ([262,263] name[263,264] =[265,266] num[267,268] )[268,269] ,[269,270] name[271,272] )[272,273] )[273,274] name[275,282] .[282,283] name[283,286] ([286,287] name[287,288] ,[288,289] name[290,291] )[291,292] ;[292,293] return[295,301] name[302,303] ;[303,304] }[305,306] function[307,315] name[316,320] ([320,321] name[321,322] )[322,323] {[324,325] var[327,330] name[331,332] ,[332,333] name[336,337] =[338,339] ([340,341] ([341,342] name[342,343] =[344,345] num[346,347] )[347,348] ,[348,349] name[350,351] +/-[352,353] name[354,355] )[355,356] ;[356,357] return[359,365] [[366,367] name[367,368] ,[368,369] name[370,371] ][371,372] ;[372,373] }[374,375] function[376,384] name[385,391] ([391,392] name[392,393] )[393,394] {[395,396] var[398,401] name[402,403] ,[403,404] name[407,408] =[409,410] ([411,412] ([412,413] name[413,414] =[415,416] num[417,418] )[418,419] ,[419,420] name[421,424] ([424,425] name[425,426] )[426,427] ,[427,428] name[429,430] )[430,431] ;[431,432] return[434,440] [[441,442] name[442,443] ,[443,444] name[445,446] ,[446,447] name[448,449] ][449,450] ;[450,451] }[452,453] function[454,462] name[463,466] ([466,467] name[467,468] )[468,469] {[470,471] name[473,480] .[480,481] name[481,484] ([484,485] string[485,490|486,489]="log" ,[490,491] name[492,493] )[493,494] ;[494,495] }[496,497] name[498,505] .[505,506] name[506,509] ([509,510] name[510,514] ([514,515] num[515,516] )[516,517] ,[517,518] name[519,523] ([523,524] num[524,525] )[525,526] ,[526,527] name[528,532] ([532,533] num[533,534] )[534,535] ,[535,536] name[537,543] ([543,544] num[544,545] )[545,546] )[546,547] ;[547,548] end=549
```

## parses: tree

```
Program[0,549] sourceType="module"
  body[0]: VariableDeclaration[127,168] kind="var"
    declarations[0]: VariableDeclarator[131,132]
      id: Identifier[131,132] name="a"
    declarations[1]: VariableDeclarator[135,136]
      id: Identifier[135,136] name="c"
    declarations[2]: VariableDeclarator[139,167]
      id: Identifier[139,140] name="b"
      init: SequenceExpression[144,166]
        expressions[0]: AssignmentExpression[145,151] operator="="
          left: Identifier[145,146] name="a"
          right: Literal[149,151] value=42 raw="42"
        expressions[1]: AssignmentExpression[155,161] operator="="
          left: Identifier[155,156] name="c"
          right: Literal[159,161] value=42 raw="42"
        expressions[2]: Literal[164,166] value=42 raw="42"
  body[1]: ExpressionStatement[169,208]
    expression: CallExpression[169,207]
      callee: MemberExpression[169,180]
        object: Identifier[169,176] name="console"
        property: Identifier[177,180] name="log"
      arguments[0]: BinaryExpression[181,188] operator="==="
        left: Identifier[181,182] name="a"
        right: Identifier[187,188] name="c"
      arguments[1]: BinaryExpression[190,197] operator="==="
        left: Identifier[190,191] name="c"
        right: Identifier[196,197] name="b"
      arguments[2]: BinaryExpression[199,206] operator="==="
        left: Identifier[199,200] name="b"
        right: Identifier[205,206] name="a"
  body[2]: FunctionDeclaration[209,306]
    id: Identifier[218,222] name="test"
    params: Identifier[223,224] name="x"
    body: BlockStatement[226,306]
      body[0]: VariableDeclaration[229,255] kind="var"
        declarations[0]: VariableDeclarator[233,234]
          id: Identifier[233,234] name="p"
        declarations[1]: VariableDeclarator[238,254]
          id: Identifier[238,239] name="q"
          init: SequenceExpression[243,253]
            expressions[0]: AssignmentExpression[244,249] operator="="
              left: Identifier[244,245] name="p"
              right: Literal[248,249] value=1 raw="1"
            expressions[1]: Identifier[252,253] name="x"
      body[1]: IfStatement[257,293]
        test: SequenceExpression[262,272]
          expressions[0]: AssignmentExpression[263,268] operator="="
            left: Identifier[263,264] name="p"
            right: Literal[267,268] value=2 raw="2"
          expressions[1]: Identifier[271,272] name="q"
        consequent: ExpressionStatement[275,293]
          expression: CallExpression[275,292]
            callee: MemberExpression[275,286]
              object: Identifier[275,282] name="console"
              property: Identifier[283,286] name="log"
            arguments[0]: Identifier[287,288] name="p"
            arguments[1]: Identifier[290,291] name="q"
      body[2]: ReturnStatement[295,304]
        argument: Identifier[302,303] name="p"
  body[3]: FunctionDeclaration[307,375]
    id: Identifier[316,320] name="kept"
    params: Identifier[321,322] name="x"
    body: BlockStatement[324,375]
      body[0]: VariableDeclaration[327,357] kind="var"
        declarations[0]: VariableDeclarator[331,332]
          id: Identifier[331,332] name="p"
        declarations[1]: VariableDeclarator[336,356]
          id: Identifier[336,337] name="q"
          init: SequenceExpression[341,355]
            expressions[0]: AssignmentExpression[342,347] operator="="
              left: Identifier[342,343] name="p"
              right: Literal[346,347] value=1 raw="1"
            expressions[1]: BinaryExpression[350,355] operator="+"
              left: Identifier[350,351] name="p"
              right: Identifier[354,355] name="x"
      body[1]: ReturnStatement[359,373]
        argument: ArrayExpression[366,372]
          elements[0]: Identifier[367,368] name="p"
          elements[1]: Identifier[370,371] name="q"
  body[4]: FunctionDeclaration[376,453]
    id: Identifier[385,391] name="called"
    params: Identifier[392,393] name="x"
    body: BlockStatement[395,453]
      body[0]: VariableDeclaration[398,432] kind="var"
        declarations[0]: VariableDeclarator[402,403]
          id: Identifier[402,403] name="p"
        declarations[1]: VariableDeclarator[407,431]
          id: Identifier[407,408] name="q"
          init: SequenceExpression[412,430]
            expressions[0]: AssignmentExpression[413,418] operator="="
              left: Identifier[413,414] name="p"
              right: Literal[417,418] value=1 raw="1"
            expressions[1]: CallExpression[421,427]
              callee: Identifier[421,424] name="log"
              arguments: Identifier[425,426] name="p"
            expressions[2]: Identifier[429,430] name="p"
      body[1]: ReturnStatement[434,451]
        argument: ArrayExpression[441,450]
          elements[0]: Identifier[442,443] name="p"
          elements[1]: Identifier[445,446] name="q"
          elements[2]: Identifier[448,449] name="x"
  body[5]: FunctionDeclaration[454,497]
    id: Identifier[463,466] name="log"
    params: Identifier[467,468] name="v"
    body: BlockStatement[470,497]
      body: ExpressionStatement[473,495]
        expression: CallExpression[473,494]
          callee: MemberExpression[473,484]
            object: Identifier[473,480] name="console"
            property: Identifier[481,484] name="log"
          arguments[0]: Literal[485,490] value="log" raw="\"log\""
          arguments[1]: Identifier[492,493] name="v"
  body[6]: ExpressionStatement[498,548]
    expression: CallExpression[498,547]
      callee: MemberExpression[498,509]
        object: Identifier[498,505] name="console"
        property: Identifier[506,509] name="log"
      arguments[0]: CallExpression[510,517]
        callee: Identifier[510,514] name="test"
        arguments: Literal[515,516] value=1 raw="1"
      arguments[1]: CallExpression[519,526]
        callee: Identifier[519,523] name="test"
        arguments: Literal[524,525] value=0 raw="0"
      arguments[2]: CallExpression[528,535]
        callee: Identifier[528,532] name="kept"
        arguments: Literal[533,534] value=4 raw="4"
      arguments[3]: CallExpression[537,546]
        callee: Identifier[537,543] name="called"
        arguments: Literal[544,545] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
var a, c, b = (a = 42, c = 42, 42);
console.log(a === c, c === b, b === a);
function test(x) {
  var p, q = (p = 1, x);
  if (p = 2, q) console.log(p, q);
  return p;
}
function kept(x) {
  var p, q = (p = 1, p + x);
  return [p, q];
}
function called(x) {
  var p, q = (p = 1, log(p), p);
  return [p, q, x];
}
function log(v) {
  console.log("log", v);
}
console.log(test(1), test(0), kept(4), called(5));
```

## prints {"mode":"minify"}: code

```
var a,c,b=(a=42,c=42,42);console.log(a===c,c===b,b===a);function test(x){var p,q=(p=1,x);if(p=2,q)console.log(p,q);return p}function kept(x){var p,q=(p=1,p+x);return[p,q]}function called(x){var p,q=(p=1,log(p),p);return[p,q,x]}function log(v){console.log("log",v)}console.log(test(1),test(0),kept(4),called(5));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0,!0,!0);function test(x){var q=x;return q&&console.log(2,q),2}console.log(test(1),test(0),function(){var p,q=(p=1,p+4);return[p,q]}(),function(){var p,q=(p=1,console.log("log",p),p);return[p,q,5]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a,c,b=(a=42,c=42,42);console.log(a===c,c===b,b===a);function test(x){var q=x;return q&&console.log(2,q),2}function kept(x){var p,q=(p=1,p+x);return[p,q]}function called(x){var p,q=(p=1,log(p),p);return[p,q,x]}function log(v){console.log("log",v)}console.log(test(1),test(0),kept(4),called(5));
```

## prints {"mode":"copy"}: code

```
// A sequence whose value is read folds the writes before its last item, a
// name or literal, as a statement's sequence does.
var a,
	c,
	b = ((a = 42), (c = 42), 42);
console.log(a === c, c === b, b === a);
function test(x) {
	var p,
		q = ((p = 1), x);
	if (((p = 2), q)) console.log(p, q);
	return p;
}
function kept(x) {
	var p,
		q = ((p = 1), p + x);
	return [p, q];
}
function called(x) {
	var p,
		q = ((p = 1), log(p), p);
	return [p, q, x];
}
function log(v) {
	console.log("log", v);
}
console.log(test(1), test(0), kept(4), called(5));

```

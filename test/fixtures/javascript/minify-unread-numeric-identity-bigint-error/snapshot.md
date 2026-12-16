## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] try[23,26] {[27,28] num[31,33]=1n *[34,35] num[36,37] ;[37,38] }[40,41] catch[42,47] ([48,49] name[49,54] )[54,55] {[56,57] return[60,66] name[67,72] .[72,73] name[73,80] ;[80,81] }[83,84] }[85,86] function[87,95] name[96,104] ([104,105] name[105,110] )[110,111] {[112,113] try[115,118] {[119,120] name[123,128] *[129,130] num[131,132] ;[132,133] }[135,136] catch[137,142] ([143,144] name[144,149] )[149,150] {[151,152] return[155,161] name[162,167] .[167,168] name[168,175] ;[175,176] }[178,179] }[180,181] function[182,190] name[191,198] ([198,199] name[199,204] )[204,205] {[206,207] try[209,212] {[213,214] num[217,218] *[219,220] name[221,226] ;[226,227] }[229,230] catch[231,236] ([237,238] name[238,243] )[243,244] {[245,246] return[249,255] name[256,261] .[261,262] name[262,269] ;[269,270] }[272,273] }[274,275] function[276,284] name[285,291] ([291,292] name[292,297] )[297,298] {[299,300] try[302,305] {[306,307] name[310,315] /[316,317] num[318,319] ;[319,320] }[322,323] catch[324,329] ([330,331] name[331,336] )[336,337] {[338,339] return[342,348] name[349,354] .[354,355] name[355,362] ;[362,363] }[365,366] }[367,368] function[369,377] name[378,386] ([386,387] name[387,392] )[392,393] {[394,395] try[397,400] {[401,402] name[405,410] +/-[411,412] num[413,414] ;[414,415] }[417,418] catch[419,424] ([425,426] name[426,431] )[431,432] {[433,434] return[437,443] name[444,449] .[449,450] name[450,457] ;[457,458] }[460,461] }[462,463] function[464,472] name[473,484] ([484,485] name[485,490] )[490,491] {[492,493] try[495,498] {[499,500] ([503,504] name[504,509] <</>>/>>>[510,513] num[514,515] )[515,516] *[517,518] num[519,520] ;[520,521] return[524,530] string[531,539|532,538]="number" ;[539,540] }[542,543] catch[544,549] ([550,551] name[551,556] )[556,557] {[558,559] return[562,568] name[569,574] .[574,575] name[575,582] ;[582,583] }[585,586] }[587,588] function[589,597] name[598,607] ([607,608] name[608,613] )[613,614] {[615,616] try[618,621] {[622,623] name[626,631] <</>>/>>>[632,635] num[636,637] ;[637,638] return[641,647] string[648,656|649,655]="number" ;[656,657] }[659,660] catch[661,666] ([667,668] name[668,673] )[673,674] {[675,676] return[679,685] name[686,691] .[691,692] name[692,699] ;[699,700] }[702,703] }[704,705] name[706,713] .[713,714] name[714,717] ([717,718] name[720,728] ([728,729] num[729,731]=1n )[731,732] ==/!=/===/!==[733,736] name[737,745] ([745,746] )[746,747] ,[747,748] name[750,757] ([757,758] num[758,760]=1n )[760,761] ==/!=/===/!==[762,765] name[766,774] ([774,775] )[775,776] ,[776,777] name[779,785] ([785,786] num[786,788]=1n )[788,789] ==/!=/===/!==[790,793] name[794,802] ([802,803] )[803,804] ,[804,805] name[807,815] ([815,816] num[816,818]=1n )[818,819] ==/!=/===/!==[820,823] name[824,832] ([832,833] )[833,834] )[835,836] ;[836,837] name[838,845] .[845,846] name[846,849] ([849,850] name[850,858] ([858,859] num[859,860] )[860,861] ,[861,862] name[863,870] ([870,871] num[871,872] )[872,873] ,[873,874] name[875,881] ([881,882] num[882,883] )[883,884] ,[884,885] name[886,894] ([894,895] num[895,896] )[896,897] )[897,898] ;[898,899] name[900,907] .[907,908] name[908,911] ([911,912] name[912,923] ([923,924] num[924,925] )[925,926] ,[926,927] name[928,939] ([939,940] num[940,942]=1n )[942,943] ==/!=/===/!==[944,947] name[948,957] ([957,958] num[958,960]=1n )[960,961] )[961,962] ;[962,963] end=964
```

## parses: tree

```
Program[0,964] sourceType="module"
  body[0]: FunctionDeclaration[0,86]
    id: Identifier[9,17] name="expected"
    body: BlockStatement[20,86]
      body: TryStatement[23,84]
        block: BlockStatement[27,41]
          body: ExpressionStatement[31,38]
            expression: BinaryExpression[31,37] operator="*"
              left: Literal[31,33] value=1n raw="1n"
              right: Literal[36,37] value=1 raw="1"
        handler: CatchClause[42,84]
          param: Identifier[49,54] name="error"
          body: BlockStatement[56,84]
            body: ReturnStatement[60,81]
              argument: MemberExpression[67,80]
                object: Identifier[67,72] name="error"
                property: Identifier[73,80] name="message"
  body[1]: FunctionDeclaration[87,181]
    id: Identifier[96,104] name="multiply"
    params: Identifier[105,110] name="value"
    body: BlockStatement[112,181]
      body: TryStatement[115,179]
        block: BlockStatement[119,136]
          body: ExpressionStatement[123,133]
            expression: BinaryExpression[123,132] operator="*"
              left: Identifier[123,128] name="value"
              right: Literal[131,132] value=1 raw="1"
        handler: CatchClause[137,179]
          param: Identifier[144,149] name="error"
          body: BlockStatement[151,179]
            body: ReturnStatement[155,176]
              argument: MemberExpression[162,175]
                object: Identifier[162,167] name="error"
                property: Identifier[168,175] name="message"
  body[2]: FunctionDeclaration[182,275]
    id: Identifier[191,198] name="reverse"
    params: Identifier[199,204] name="value"
    body: BlockStatement[206,275]
      body: TryStatement[209,273]
        block: BlockStatement[213,230]
          body: ExpressionStatement[217,227]
            expression: BinaryExpression[217,226] operator="*"
              left: Literal[217,218] value=1 raw="1"
              right: Identifier[221,226] name="value"
        handler: CatchClause[231,273]
          param: Identifier[238,243] name="error"
          body: BlockStatement[245,273]
            body: ReturnStatement[249,270]
              argument: MemberExpression[256,269]
                object: Identifier[256,261] name="error"
                property: Identifier[262,269] name="message"
  body[3]: FunctionDeclaration[276,368]
    id: Identifier[285,291] name="divide"
    params: Identifier[292,297] name="value"
    body: BlockStatement[299,368]
      body: TryStatement[302,366]
        block: BlockStatement[306,323]
          body: ExpressionStatement[310,320]
            expression: BinaryExpression[310,319] operator="/"
              left: Identifier[310,315] name="value"
              right: Literal[318,319] value=1 raw="1"
        handler: CatchClause[324,366]
          param: Identifier[331,336] name="error"
          body: BlockStatement[338,366]
            body: ReturnStatement[342,363]
              argument: MemberExpression[349,362]
                object: Identifier[349,354] name="error"
                property: Identifier[355,362] name="message"
  body[4]: FunctionDeclaration[369,463]
    id: Identifier[378,386] name="subtract"
    params: Identifier[387,392] name="value"
    body: BlockStatement[394,463]
      body: TryStatement[397,461]
        block: BlockStatement[401,418]
          body: ExpressionStatement[405,415]
            expression: BinaryExpression[405,414] operator="-"
              left: Identifier[405,410] name="value"
              right: Literal[413,414] value=0 raw="0"
        handler: CatchClause[419,461]
          param: Identifier[426,431] name="error"
          body: BlockStatement[433,461]
            body: ReturnStatement[437,458]
              argument: MemberExpression[444,457]
                object: Identifier[444,449] name="error"
                property: Identifier[450,457] name="message"
  body[5]: FunctionDeclaration[464,588]
    id: Identifier[473,484] name="knownNumber"
    params: Identifier[485,490] name="value"
    body: BlockStatement[492,588]
      body: TryStatement[495,586]
        block: BlockStatement[499,543]
          body[0]: ExpressionStatement[503,521]
            expression: BinaryExpression[503,520] operator="*"
              left: BinaryExpression[504,515] operator=">>>"
                left: Identifier[504,509] name="value"
                right: Literal[514,515] value=0 raw="0"
              right: Literal[519,520] value=1 raw="1"
          body[1]: ReturnStatement[524,540]
            argument: Literal[531,539] value="number" raw="\"number\""
        handler: CatchClause[544,586]
          param: Identifier[551,556] name="error"
          body: BlockStatement[558,586]
            body: ReturnStatement[562,583]
              argument: MemberExpression[569,582]
                object: Identifier[569,574] name="error"
                property: Identifier[575,582] name="message"
  body[6]: FunctionDeclaration[589,705]
    id: Identifier[598,607] name="converted"
    params: Identifier[608,613] name="value"
    body: BlockStatement[615,705]
      body: TryStatement[618,703]
        block: BlockStatement[622,660]
          body[0]: ExpressionStatement[626,638]
            expression: BinaryExpression[626,637] operator=">>>"
              left: Identifier[626,631] name="value"
              right: Literal[636,637] value=0 raw="0"
          body[1]: ReturnStatement[641,657]
            argument: Literal[648,656] value="number" raw="\"number\""
        handler: CatchClause[661,703]
          param: Identifier[668,673] name="error"
          body: BlockStatement[675,703]
            body: ReturnStatement[679,700]
              argument: MemberExpression[686,699]
                object: Identifier[686,691] name="error"
                property: Identifier[692,699] name="message"
  body[7]: ExpressionStatement[706,837]
    expression: CallExpression[706,836]
      callee: MemberExpression[706,717]
        object: Identifier[706,713] name="console"
        property: Identifier[714,717] name="log"
      arguments[0]: BinaryExpression[720,747] operator="==="
        left: CallExpression[720,732]
          callee: Identifier[720,728] name="multiply"
          arguments: Literal[729,731] value=1n raw="1n"
        right: CallExpression[737,747]
          callee: Identifier[737,745] name="expected"
      arguments[1]: BinaryExpression[750,776] operator="==="
        left: CallExpression[750,761]
          callee: Identifier[750,757] name="reverse"
          arguments: Literal[758,760] value=1n raw="1n"
        right: CallExpression[766,776]
          callee: Identifier[766,774] name="expected"
      arguments[2]: BinaryExpression[779,804] operator="==="
        left: CallExpression[779,789]
          callee: Identifier[779,785] name="divide"
          arguments: Literal[786,788] value=1n raw="1n"
        right: CallExpression[794,804]
          callee: Identifier[794,802] name="expected"
      arguments[3]: BinaryExpression[807,834] operator="==="
        left: CallExpression[807,819]
          callee: Identifier[807,815] name="subtract"
          arguments: Literal[816,818] value=1n raw="1n"
        right: CallExpression[824,834]
          callee: Identifier[824,832] name="expected"
  body[8]: ExpressionStatement[838,899]
    expression: CallExpression[838,898]
      callee: MemberExpression[838,849]
        object: Identifier[838,845] name="console"
        property: Identifier[846,849] name="log"
      arguments[0]: CallExpression[850,861]
        callee: Identifier[850,858] name="multiply"
        arguments: Literal[859,860] value=2 raw="2"
      arguments[1]: CallExpression[863,873]
        callee: Identifier[863,870] name="reverse"
        arguments: Literal[871,872] value=2 raw="2"
      arguments[2]: CallExpression[875,884]
        callee: Identifier[875,881] name="divide"
        arguments: Literal[882,883] value=2 raw="2"
      arguments[3]: CallExpression[886,897]
        callee: Identifier[886,894] name="subtract"
        arguments: Literal[895,896] value=2 raw="2"
  body[9]: ExpressionStatement[900,963]
    expression: CallExpression[900,962]
      callee: MemberExpression[900,911]
        object: Identifier[900,907] name="console"
        property: Identifier[908,911] name="log"
      arguments[0]: CallExpression[912,926]
        callee: Identifier[912,923] name="knownNumber"
        arguments: Literal[924,925] value=2 raw="2"
      arguments[1]: BinaryExpression[928,961] operator="==="
        left: CallExpression[928,943]
          callee: Identifier[928,939] name="knownNumber"
          arguments: Literal[940,942] value=1n raw="1n"
        right: CallExpression[948,961]
          callee: Identifier[948,957] name="converted"
          arguments: Literal[958,960] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
function expected() {
  try {
    1n * 1;
  } catch (error) {
    return error.message;
  }
}
function multiply(value) {
  try {
    value * 1;
  } catch (error) {
    return error.message;
  }
}
function reverse(value) {
  try {
    1 * value;
  } catch (error) {
    return error.message;
  }
}
function divide(value) {
  try {
    value / 1;
  } catch (error) {
    return error.message;
  }
}
function subtract(value) {
  try {
    value - 0;
  } catch (error) {
    return error.message;
  }
}
function knownNumber(value) {
  try {
    (value >>> 0) * 1;
    return "number";
  } catch (error) {
    return error.message;
  }
}
function converted(value) {
  try {
    value >>> 0;
    return "number";
  } catch (error) {
    return error.message;
  }
}
console.log(
  multiply(1n) === expected(),
  reverse(1n) === expected(),
  divide(1n) === expected(),
  subtract(1n) === expected()
);
console.log(multiply(2), reverse(2), divide(2), subtract(2));
console.log(knownNumber(2), knownNumber(1n) === converted(1n));
```

## prints {"mode":"minify"}: code

```
function expected(){try{1n*1}catch(error){return error.message}}function multiply(value){try{value*1}catch(error){return error.message}}function reverse(value){try{1*value}catch(error){return error.message}}function divide(value){try{value/1}catch(error){return error.message}}function subtract(value){try{value-0}catch(error){return error.message}}function knownNumber(value){try{(value>>>0)*1;return"number"}catch(error){return error.message}}function converted(value){try{value>>>0;return"number"}catch(error){return error.message}}console.log(multiply(1n)===expected(),reverse(1n)===expected(),divide(1n)===expected(),subtract(1n)===expected());console.log(multiply(2),reverse(2),divide(2),subtract(2));console.log(knownNumber(2),knownNumber(1n)===converted(1n));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":false}: code

```
function expected(){try{1n*1}catch(error){return error.message}}function multiply(value){try{value*1}catch(error){return error.message}}function reverse(value){try{1*value}catch(error){return error.message}}function divide(value){try{value/1}catch(error){return error.message}}function subtract(value){try{value-0}catch(error){return error.message}}function knownNumber(value){try{value>>>0;return"number"}catch(error){return error.message}}function converted(value){try{value>>>0;return"number"}catch(error){return error.message}}console.log(multiply(1n)===expected(),reverse(1n)===expected(),divide(1n)===expected(),subtract(1n)===expected()),console.log(multiply(2),reverse(2),divide(2),subtract(2)),console.log(knownNumber(2),knownNumber(1n)===converted(1n));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":true}: code

```
function expected(){try{1n*1}catch(e){return e.message}}function multiply(e){try{e*1}catch(e){return e.message}}function reverse(e){try{1*e}catch(e){return e.message}}function divide(e){try{e/1}catch(e){return e.message}}function subtract(e){try{e-0}catch(e){return e.message}}function knownNumber(e){try{e>>>0;return"number"}catch(e){return e.message}}function converted(e){try{e>>>0;return"number"}catch(e){return e.message}}console.log(multiply(1n)===expected(),reverse(1n)===expected(),divide(1n)===expected(),subtract(1n)===expected()),console.log(multiply(2),reverse(2),divide(2),subtract(2)),console.log(knownNumber(2),knownNumber(1n)===converted(1n));
```

## prints {"mode":"copy"}: code

```
function expected() {
	try {
		1n * 1;
	} catch (error) {
		return error.message;
	}
}
function multiply(value) {
	try {
		value * 1;
	} catch (error) {
		return error.message;
	}
}
function reverse(value) {
	try {
		1 * value;
	} catch (error) {
		return error.message;
	}
}
function divide(value) {
	try {
		value / 1;
	} catch (error) {
		return error.message;
	}
}
function subtract(value) {
	try {
		value - 0;
	} catch (error) {
		return error.message;
	}
}
function knownNumber(value) {
	try {
		(value >>> 0) * 1;
		return "number";
	} catch (error) {
		return error.message;
	}
}
function converted(value) {
	try {
		value >>> 0;
		return "number";
	} catch (error) {
		return error.message;
	}
}
console.log(
	multiply(1n) === expected(),
	reverse(1n) === expected(),
	divide(1n) === expected(),
	subtract(1n) === expected()
);
console.log(multiply(2), reverse(2), divide(2), subtract(2));
console.log(knownNumber(2), knownNumber(1n) === converted(1n));

```

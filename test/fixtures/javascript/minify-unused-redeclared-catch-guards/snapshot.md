## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] name[30,35] )[35,36] {[37,38] name[39,44] .[44,45] name[45,49] ([49,50] name[50,55] )[55,56] ;[56,57] return[58,64] name[65,70] ;[70,71] }[72,73] function[74,82] name[83,87] ([87,88] )[88,89] {[90,91] try[93,96] {[97,98] throw[99,104] num[105,106] ;[106,107] }[108,109] catch[110,115] ([116,117] name[117,122] )[122,123] {[124,125] var[128,131] name[132,137] =[138,139] name[140,144] ([144,145] num[145,146] )[146,147] ;[147,148] return[151,157] name[158,163] ;[163,164] }[166,167] }[168,169] function[170,178] name[179,185] ([185,186] )[186,187] {[188,189] try[191,194] {[195,196] throw[197,202] num[203,204] ;[204,205] }[206,207] catch[208,213] ([214,215] name[215,220] )[220,221] {[222,223] var[226,229] name[230,235] =[236,237] name[238,242] ([242,243] num[243,244] )[244,245] ;[245,246] return[249,255] name[256,260] ([260,261] string[261,268|262,267]="error" )[268,269] ;[269,270] }[272,273] }[274,275] var[276,279] name[280,285] =[286,287] string[288,297|289,296]="outside" ;[297,298] function[299,307] name[308,315] ([315,316] )[316,317] {[318,319] try[321,324] {[325,326] throw[327,332] num[333,334] ;[334,335] }[336,337] catch[338,343] ([344,345] name[345,350] )[350,351] {[352,353] var[354,357] name[358,363] =[364,365] name[366,370] ([370,371] num[371,372] )[372,373] ;[373,374] }[375,376] return[378,384] name[385,390] ;[390,391] }[392,393] function[394,402] name[403,411] ([411,412] )[412,413] {[414,415] try[417,420] {[421,422] throw[423,428] num[429,430] ;[430,431] }[432,433] catch[434,439] ([440,441] name[441,446] )[446,447] {[448,449] var[452,455] name[456,461] ;[461,462] name[465,470] =[471,472] name[473,477] ([477,478] num[478,479] )[479,480] ;[480,481] return[484,490] name[491,496] ;[496,497] }[499,500] }[501,502] function[503,511] name[512,518] ([518,519] )[519,520] {[521,522] try[524,527] {[528,529] throw[530,535] num[536,537] ;[537,538] }[539,540] catch[541,546] ([547,548] name[548,553] )[553,554] {[555,556] var[559,562] name[563,568] =[569,570] name[571,575] ([575,576] num[576,577] )[577,578] ;[578,579] try[582,585] {[586,587] throw[588,593] num[594,595] ;[595,596] }[597,598] catch[599,604] ([605,606] name[606,611] )[611,612] {[613,614] return[615,621] name[622,627] ;[627,628] }[629,630] }[632,633] }[634,635] function[636,644] name[645,654] ([654,655] )[655,656] {[657,658] try[660,663] {[664,665] throw[666,671] num[672,673] ;[673,674] }[675,676] catch[677,682] ([683,684] comment[684,703|686,701|684,686]/* name[704,709] )[709,710] {[711,712] var[713,716] name[717,722] =[723,724] name[725,729] ([729,730] num[730,731] )[731,732] ;[732,733] }[734,735] }[736,737] try[738,741] {[742,743] throw[745,750] {[751,752] [[753,754] name[754,760] .[760,761] name[761,769] ][769,770] ([770,771] )[771,772] {[773,774] name[775,780] .[780,781] name[781,785] ([785,786] string[786,796|787,795]="iterator" )[796,797] ;[797,798] return[799,805] [[806,807] num[807,808] ][808,809] .[809,810] name[810,816] ([816,817] )[817,818] ;[818,819] }[820,821] }[822,823] ;[823,824] }[825,826] catch[827,832] ([833,834] [[834,835] name[835,841] ][841,842] )[842,843] {[844,845] name[846,851] .[851,852] name[852,856] ([856,857] string[857,866|858,865]="pattern" )[866,867] ;[867,868] }[869,870] name[871,878] .[878,879] name[879,882] ([882,883] name[883,887] ([887,888] )[888,889] ,[889,890] name[891,897] ([897,898] )[898,899] ,[899,900] name[901,908] ([908,909] )[909,910] ,[910,911] name[912,917] ,[917,918] name[919,927] ([927,928] )[928,929] ,[929,930] name[931,937] ([937,938] )[938,939] ,[939,940] name[941,950] ([950,951] )[951,952] )[952,953] ;[953,954] name[955,962] .[962,963] name[963,966] ([966,967] name[967,972] .[972,973] name[973,977] ([977,978] string[978,981|979,980]="," )[981,982] )[982,983] ;[983,984] end=985
```

## parses: tree

```
Program[0,985] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,73]
    id: Identifier[25,29] name="mark"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,73]
      body[0]: ExpressionStatement[39,57]
        expression: CallExpression[39,56]
          callee: MemberExpression[39,49]
            object: Identifier[39,44] name="trace"
            property: Identifier[45,49] name="push"
          arguments: Identifier[50,55] name="value"
      body[1]: ReturnStatement[58,71]
        argument: Identifier[65,70] name="value"
  body[2]: FunctionDeclaration[74,169]
    id: Identifier[83,87] name="read"
    body: BlockStatement[90,169]
      body: TryStatement[93,167]
        block: BlockStatement[97,109]
          body: ThrowStatement[99,107]
            argument: Literal[105,106] value=7 raw="7"
        handler: CatchClause[110,167]
          param: Identifier[117,122] name="error"
          body: BlockStatement[124,167]
            body[0]: VariableDeclaration[128,148] kind="var"
              declarations: VariableDeclarator[132,147]
                id: Identifier[132,137] name="error"
                init: CallExpression[140,147]
                  callee: Identifier[140,144] name="mark"
                  arguments: Literal[145,146] value=2 raw="2"
            body[1]: ReturnStatement[151,164]
              argument: Identifier[158,163] name="error"
  body[3]: FunctionDeclaration[170,275]
    id: Identifier[179,185] name="pinned"
    body: BlockStatement[188,275]
      body: TryStatement[191,273]
        block: BlockStatement[195,207]
          body: ThrowStatement[197,205]
            argument: Literal[203,204] value=7 raw="7"
        handler: CatchClause[208,273]
          param: Identifier[215,220] name="error"
          body: BlockStatement[222,273]
            body[0]: VariableDeclaration[226,246] kind="var"
              declarations: VariableDeclarator[230,245]
                id: Identifier[230,235] name="error"
                init: CallExpression[238,245]
                  callee: Identifier[238,242] name="mark"
                  arguments: Literal[243,244] value=3 raw="3"
            body[1]: ReturnStatement[249,270]
              argument: CallExpression[256,269]
                callee: Identifier[256,260] name="eval"
                arguments: Literal[261,268] value="error" raw="\"error\""
  body[4]: VariableDeclaration[276,298] kind="var"
    declarations: VariableDeclarator[280,297]
      id: Identifier[280,285] name="error"
      init: Literal[288,297] value="outside" raw="\"outside\""
  body[5]: FunctionDeclaration[299,393]
    id: Identifier[308,315] name="outside"
    body: BlockStatement[318,393]
      body[0]: TryStatement[321,376]
        block: BlockStatement[325,337]
          body: ThrowStatement[327,335]
            argument: Literal[333,334] value=7 raw="7"
        handler: CatchClause[338,376]
          param: Identifier[345,350] name="error"
          body: BlockStatement[352,376]
            body: VariableDeclaration[354,374] kind="var"
              declarations: VariableDeclarator[358,373]
                id: Identifier[358,363] name="error"
                init: CallExpression[366,373]
                  callee: Identifier[366,370] name="mark"
                  arguments: Literal[371,372] value=4 raw="4"
      body[1]: ReturnStatement[378,391]
        argument: Identifier[385,390] name="error"
  body[6]: FunctionDeclaration[394,502]
    id: Identifier[403,411] name="assigned"
    body: BlockStatement[414,502]
      body: TryStatement[417,500]
        block: BlockStatement[421,433]
          body: ThrowStatement[423,431]
            argument: Literal[429,430] value=7 raw="7"
        handler: CatchClause[434,500]
          param: Identifier[441,446] name="error"
          body: BlockStatement[448,500]
            body[0]: VariableDeclaration[452,462] kind="var"
              declarations: VariableDeclarator[456,461]
                id: Identifier[456,461] name="error"
            body[1]: ExpressionStatement[465,481]
              expression: AssignmentExpression[465,480] operator="="
                left: Identifier[465,470] name="error"
                right: CallExpression[473,480]
                  callee: Identifier[473,477] name="mark"
                  arguments: Literal[478,479] value=5 raw="5"
            body[2]: ReturnStatement[484,497]
              argument: Identifier[491,496] name="error"
  body[7]: FunctionDeclaration[503,635]
    id: Identifier[512,518] name="nested"
    body: BlockStatement[521,635]
      body: TryStatement[524,633]
        block: BlockStatement[528,540]
          body: ThrowStatement[530,538]
            argument: Literal[536,537] value=7 raw="7"
        handler: CatchClause[541,633]
          param: Identifier[548,553] name="error"
          body: BlockStatement[555,633]
            body[0]: VariableDeclaration[559,579] kind="var"
              declarations: VariableDeclarator[563,578]
                id: Identifier[563,568] name="error"
                init: CallExpression[571,578]
                  callee: Identifier[571,575] name="mark"
                  arguments: Literal[576,577] value=6 raw="6"
            body[1]: TryStatement[582,630]
              block: BlockStatement[586,598]
                body: ThrowStatement[588,596]
                  argument: Literal[594,595] value=8 raw="8"
              handler: CatchClause[599,630]
                param: Identifier[606,611] name="error"
                body: BlockStatement[613,630]
                  body: ReturnStatement[615,628]
                    argument: Identifier[622,627] name="error"
  body[8]: FunctionDeclaration[636,737]
    id: Identifier[645,654] name="commented"
    body: BlockStatement[657,737]
      body: TryStatement[660,735]
        block: BlockStatement[664,676]
          body: ThrowStatement[666,674]
            argument: Literal[672,673] value=7 raw="7"
        handler: CatchClause[677,735]
          param: Identifier[704,709] name="error"
          body: BlockStatement[711,735]
            body: VariableDeclaration[713,733] kind="var"
              declarations: VariableDeclarator[717,732]
                id: Identifier[717,722] name="error"
                init: CallExpression[725,732]
                  callee: Identifier[725,729] name="mark"
                  arguments: Literal[730,731] value=9 raw="9"
  body[9]: TryStatement[738,870]
    block: BlockStatement[742,826]
      body: ThrowStatement[745,824]
        argument: ObjectExpression[751,823]
          properties: Property[753,821] computed method kind="init"
            key: MemberExpression[754,769]
              object: Identifier[754,760] name="Symbol"
              property: Identifier[761,769] name="iterator"
            value: FunctionExpression[770,821]
              body: BlockStatement[773,821]
                body[0]: ExpressionStatement[775,798]
                  expression: CallExpression[775,797]
                    callee: MemberExpression[775,785]
                      object: Identifier[775,780] name="trace"
                      property: Identifier[781,785] name="push"
                    arguments: Literal[786,796] value="iterator" raw="\"iterator\""
                body[1]: ReturnStatement[799,819]
                  argument: CallExpression[806,818]
                    callee: MemberExpression[806,816]
                      object: ArrayExpression[806,809]
                        elements: Literal[807,808] value=1 raw="1"
                      property: Identifier[810,816] name="values"
    handler: CatchClause[827,870]
      param: ArrayPattern[834,842]
        elements: Identifier[835,841] name="unused"
      body: BlockStatement[844,870]
        body: ExpressionStatement[846,868]
          expression: CallExpression[846,867]
            callee: MemberExpression[846,856]
              object: Identifier[846,851] name="trace"
              property: Identifier[852,856] name="push"
            arguments: Literal[857,866] value="pattern" raw="\"pattern\""
  body[10]: ExpressionStatement[871,954]
    expression: CallExpression[871,953]
      callee: MemberExpression[871,882]
        object: Identifier[871,878] name="console"
        property: Identifier[879,882] name="log"
      arguments[0]: CallExpression[883,889]
        callee: Identifier[883,887] name="read"
      arguments[1]: CallExpression[891,899]
        callee: Identifier[891,897] name="pinned"
      arguments[2]: CallExpression[901,910]
        callee: Identifier[901,908] name="outside"
      arguments[3]: Identifier[912,917] name="error"
      arguments[4]: CallExpression[919,929]
        callee: Identifier[919,927] name="assigned"
      arguments[5]: CallExpression[931,939]
        callee: Identifier[931,937] name="nested"
      arguments[6]: CallExpression[941,952]
        callee: Identifier[941,950] name="commented"
  body[11]: ExpressionStatement[955,984]
    expression: CallExpression[955,983]
      callee: MemberExpression[955,966]
        object: Identifier[955,962] name="console"
        property: Identifier[963,966] name="log"
      arguments: CallExpression[967,982]
        callee: MemberExpression[967,977]
          object: Identifier[967,972] name="trace"
          property: Identifier[973,977] name="join"
        arguments: Literal[978,981] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var trace = [];
function mark(value) {
  trace.push(value);
  return value;
}
function read() {
  try {
    throw 7;
  } catch (error) {
    var error = mark(2);
    return error;
  }
}
function pinned() {
  try {
    throw 7;
  } catch (error) {
    var error = mark(3);
    return eval("error");
  }
}
var error = "outside";
function outside() {
  try {
    throw 7;
  } catch (error) {
    var error = mark(4);
  }
  return error;
}
function assigned() {
  try {
    throw 7;
  } catch (error) {
    var error;
    error = mark(5);
    return error;
  }
}
function nested() {
  try {
    throw 7;
  } catch (error) {
    var error = mark(6);
    try {
      throw 8;
    } catch (error) {
      return error;
    }
  }
}
function commented() {
  try {
    throw 7;
  } catch (error) {
    var error = mark(9);
  }
}
try {
  throw {
    [Symbol.iterator]() {
      trace.push("iterator");
      return [1].values();
    },
  };
} catch ([unused]) {
  trace.push("pattern");
}
console.log(
  read(),
  pinned(),
  outside(),
  error,
  assigned(),
  nested(),
  commented()
);
console.log(trace.join(","));
```

## prints {"mode":"minify"}: code

```
var trace=[];function mark(value){trace.push(value);return value}function read(){try{throw 7}catch(error){var error=mark(2);return error}}function pinned(){try{throw 7}catch(error){var error=mark(3);return eval("error")}}var error="outside";function outside(){try{throw 7}catch(error){var error=mark(4)}return error}function assigned(){try{throw 7}catch(error){var error;error=mark(5);return error}}function nested(){try{throw 7}catch(error){var error=mark(6);try{throw 8}catch(error){return error}}}function commented(){try{throw 7}catch(error){var error=mark(9)}}try{throw{[Symbol.iterator](){trace.push("iterator");return[1].values()}}}catch([unused]){trace.push("pattern")}console.log(read(),pinned(),outside(),error,assigned(),nested(),commented());console.log(trace.join(","));
```

## prints {"compress":{"ecma":2020},"mangle":false,"ecma":2020,"mode":"minify"}: code

```
var trace=[];function mark(value){return trace.push(value),value}function read(){try{throw 7}catch(error){var error=mark(2);return error}}function pinned(){try{throw 7}catch(error){var error=mark(3);return eval(`error`)}}var error=`outside`;function outside(){try{throw 7}catch(error){var error=mark(4)}return error}function assigned(){try{throw 7}catch(error){var error=mark(5);return error}}function nested(){try{throw 7}catch{mark(6);try{throw 8}catch(error){return error}}}function commented(){try{throw 7}catch(/*! keep binding */error){mark(9)}}try{throw{[Symbol.iterator]:()=>(trace.push(`iterator`),[1].values())}}catch([unused]){trace.push(`pattern`)}console.log(read(),pinned(),outside(),error,assigned(),nested(),commented()),console.log(trace.join(`,`));
```

## prints {"compress":{"ecma":2018},"mangle":false,"ecma":2018,"mode":"minify"}: code

```
var trace=[];function mark(value){return trace.push(value),value}function read(){try{throw 7}catch(error){var error=mark(2);return error}}function pinned(){try{throw 7}catch(error){var error=mark(3);return eval(`error`)}}var error=`outside`;function outside(){try{throw 7}catch(error){var error=mark(4)}return error}function assigned(){try{throw 7}catch(error){var error=mark(5);return error}}function nested(){try{throw 7}catch(error){mark(6);try{throw 8}catch(error){return error}}}function commented(){try{throw 7}catch(/*! keep binding */error){mark(9)}}try{throw{[Symbol.iterator]:()=>(trace.push(`iterator`),[1].values())}}catch([unused]){trace.push(`pattern`)}console.log(read(),pinned(),outside(),error,assigned(),nested(),commented()),console.log(trace.join(`,`));
```

## prints {"compress":{"ecma":2020,"unused":false},"mangle":false,"ecma":2020,"mode":"minify"}: code

```
var trace=[];function mark(value){return trace.push(value),value}function read(){try{throw 7}catch(error){var error=mark(2);return error}}function pinned(){try{throw 7}catch(error){var error=mark(3);return eval(`error`)}}var error=`outside`;function outside(){try{throw 7}catch(error){var error=mark(4)}return error}function assigned(){try{throw 7}catch(error){var error=mark(5);return error}}function nested(){try{throw 7}catch(error){var error=mark(6);try{throw 8}catch(error){return error}}}function commented(){try{throw 7}catch(/*! keep binding */error){var error=mark(9)}}try{throw{[Symbol.iterator]:()=>(trace.push(`iterator`),[1].values())}}catch([unused]){trace.push(`pattern`)}console.log(read(),pinned(),outside(),error,assigned(),nested(),commented()),console.log(trace.join(`,`));
```

## prints {"mode":"copy"}: code

```
var trace = [];
function mark(value) { trace.push(value); return value; }
function read() {
 try { throw 7; } catch (error) {
  var error = mark(2);
  return error;
 }
}
function pinned() {
 try { throw 7; } catch (error) {
  var error = mark(3);
  return eval("error");
 }
}
var error = "outside";
function outside() {
 try { throw 7; } catch (error) { var error = mark(4); }
 return error;
}
function assigned() {
 try { throw 7; } catch (error) {
  var error;
  error = mark(5);
  return error;
 }
}
function nested() {
 try { throw 7; } catch (error) {
  var error = mark(6);
  try { throw 8; } catch (error) { return error; }
 }
}
function commented() {
 try { throw 7; } catch (/*! keep binding */ error) { var error = mark(9); }
}
try {
 throw { [Symbol.iterator]() { trace.push("iterator"); return [1].values(); } };
} catch ([unused]) { trace.push("pattern"); }
console.log(read(), pinned(), outside(), error, assigned(), nested(), commented());
console.log(trace.join(","));

```

## prints {"mode":"minify","compress":{"ecma":2020,"ie8":true},"mangle":false,"ecma":2020}: code

```
var trace=[];function mark(value){return trace.push(value),value}function read(){try{throw 7}catch(error){var error=mark(2);return error}}function pinned(){try{throw 7}catch(error){var error=mark(3);return eval(`error`)}}var error=`outside`;function outside(){try{throw 7}catch(error){var error=mark(4)}return error}function assigned(){try{throw 7}catch(error){var error=mark(5);return error}}function nested(){try{throw 7}catch{mark(6);try{throw 8}catch(error){return error}}}function commented(){try{throw 7}catch(/*! keep binding */error){mark(9)}}try{throw{[Symbol.iterator]:()=>(trace.push(`iterator`),[1].values())}}catch([unused]){trace.push(`pattern`)}console.log(read(),pinned(),outside(),error,assigned(),nested(),commented()),console.log(trace.join(`,`));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":"all"}}: code

```
var trace=[];function mark(value){return trace.push(value),value}function read(){try{throw 7}catch(error){var error=mark(2);return error}}function pinned(){try{throw 7}catch(error){var error=mark(3);return eval(`error`)}}var error=`outside`;function outside(){try{throw 7}catch(error){var error=mark(4)}return error}function assigned(){try{throw 7}catch(error){var error=mark(5);return error}}function nested(){try{throw 7}catch{mark(6);try{throw 8}catch(error){return error}}}function commented(){try{throw 7}catch(/*! keep binding */error){mark(9)}}try{throw{[Symbol.iterator]:()=>(trace.push(`iterator`),[1].values())}}catch([unused]){trace.push(`pattern`)}console.log(read(),pinned(),outside(),error,assigned(),nested(),commented()),console.log(trace.join(`,`));
```

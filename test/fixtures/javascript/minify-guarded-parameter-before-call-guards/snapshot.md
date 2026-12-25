## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] [[14,15] ][15,16] ;[16,17] const[18,23] name[24,32] =[33,34] {[35,36] name[38,41] name[42,48] ([48,49] )[49,50] {[51,52] name[55,60] .[60,61] name[61,65] ([65,66] string[66,74|67,73]="getter" )[74,75] ;[75,76] return[79,85] function[86,94] ([94,95] name[95,100] )[100,101] {[102,103] name[104,109] .[109,110] name[110,114] ([114,115] name[115,120] )[120,121] ;[121,122] }[123,124] ;[124,125] }[127,128] }[129,130] ;[130,131] function[132,140] name[141,144] ([144,145] name[145,149] ,[149,150] name[151,157] =[158,159] string[160,169|161,168]="default" )[169,170] {[171,172] if[174,176] ([177,178] name[178,182] ==/!=/===/!==[183,186] string[187,190|188,189]="b" )[190,191] {[192,193] name[194,200] =[201,202] string[203,212|204,211]="changed" ;[212,213] }[214,215] name[217,225] .[225,226] name[226,232] ([232,233] name[233,239] )[239,240] ;[240,241] }[242,243] name[244,247] ([247,248] string[248,251|249,250]="a" )[251,252] ;[252,253] name[254,257] ([257,258] string[258,261|259,260]="b" )[261,262] ;[262,263] function[264,272] name[273,280] ([280,281] name[281,285] ,[285,286] name[287,293] =[294,295] string[296,305|297,304]="default" )[305,306] {[307,308] if[310,312] ([313,314] name[314,318] ==/!=/===/!==[319,322] string[323,326|324,325]="b" )[326,327] {[328,329] name[330,336] =[337,338] name[339,344] .[344,345] name[345,349] ([349,350] string[350,362|351,361]="assignment" )[362,363] ;[363,364] }[365,366] name[368,376] .[376,377] name[377,383] ([383,384] name[384,390] )[390,391] ;[391,392] }[393,394] name[395,402] ([402,403] string[403,406|404,405]="b" )[406,407] ;[407,408] function[409,417] name[418,423] ([423,424] name[424,428] ,[428,429] name[430,436] =[437,438] string[439,448|440,447]="default" )[448,449] {[450,451] name[453,458] .[458,459] name[459,463] ([463,464] string[464,472|465,471]="before" )[472,473] ;[473,474] if[476,478] ([479,480] name[480,484] ==/!=/===/!==[485,488] string[489,492|490,491]="b" )[492,493] {[494,495] name[496,502] =[503,504] string[505,514|506,513]="changed" ;[514,515] }[516,517] name[519,527] .[527,528] name[528,534] ([534,535] name[535,541] )[541,542] ;[542,543] }[544,545] name[546,551] ([551,552] string[552,555|553,554]="b" )[555,556] ;[556,557] function[558,566] name[567,580] ([580,581] name[581,585] ,[585,586] name[587,593] =[594,595] string[596,605|597,604]="default" )[605,606] {[607,608] if[610,612] ([613,614] name[614,618] ==/!=/===/!==[619,622] string[623,626|624,625]="b" )[626,627] {[628,629] name[630,636] =[637,638] string[639,648|640,647]="changed" ;[648,649] }[650,651] name[653,661] .[661,662] name[662,668] ([668,669] [[669,670] name[670,676] ,[676,677] name[678,687] [[687,688] num[688,689] ][689,690] ][690,691] .[691,692] name[692,696] ([696,697] string[697,700|698,699]=":" )[700,701] )[701,702] ;[702,703] }[704,705] name[706,719] ([719,720] string[720,723|721,722]="b" ,[723,724] string[725,735|726,734]="argument" )[735,736] ;[736,737] name[738,745] .[745,746] name[746,749] ([749,750] name[750,755] .[755,756] name[756,760] ([760,761] string[761,764|762,763]="," )[764,765] )[765,766] ;[766,767] end=768
```

## parses: tree

```
Program[0,768] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,11] name="trace"
      init: ArrayExpression[14,16]
  body[1]: VariableDeclaration[18,131] kind="const"
    declarations: VariableDeclarator[24,130]
      id: Identifier[24,32] name="receiver"
      init: ObjectExpression[35,130]
        properties: Property[38,128] kind="get"
          key: Identifier[42,48] name="accept"
          value: FunctionExpression[48,128]
            body: BlockStatement[51,128]
              body[0]: ExpressionStatement[55,76]
                expression: CallExpression[55,75]
                  callee: MemberExpression[55,65]
                    object: Identifier[55,60] name="trace"
                    property: Identifier[61,65] name="push"
                  arguments: Literal[66,74] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[79,125]
                argument: FunctionExpression[86,124]
                  params: Identifier[95,100] name="value"
                  body: BlockStatement[102,124]
                    body: ExpressionStatement[104,122]
                      expression: CallExpression[104,121]
                        callee: MemberExpression[104,114]
                          object: Identifier[104,109] name="trace"
                          property: Identifier[110,114] name="push"
                        arguments: Identifier[115,120] name="value"
  body[2]: FunctionDeclaration[132,243]
    id: Identifier[141,144] name="run"
    params[0]: Identifier[145,149] name="flag"
    params[1]: AssignmentPattern[151,169]
      left: Identifier[151,157] name="output"
      right: Literal[160,169] value="default" raw="\"default\""
    body: BlockStatement[171,243]
      body[0]: IfStatement[174,215]
        test: BinaryExpression[178,190] operator="==="
          left: Identifier[178,182] name="flag"
          right: Literal[187,190] value="b" raw="\"b\""
        consequent: BlockStatement[192,215]
          body: ExpressionStatement[194,213]
            expression: AssignmentExpression[194,212] operator="="
              left: Identifier[194,200] name="output"
              right: Literal[203,212] value="changed" raw="\"changed\""
      body[1]: ExpressionStatement[217,241]
        expression: CallExpression[217,240]
          callee: MemberExpression[217,232]
            object: Identifier[217,225] name="receiver"
            property: Identifier[226,232] name="accept"
          arguments: Identifier[233,239] name="output"
  body[3]: ExpressionStatement[244,253]
    expression: CallExpression[244,252]
      callee: Identifier[244,247] name="run"
      arguments: Literal[248,251] value="a" raw="\"a\""
  body[4]: ExpressionStatement[254,263]
    expression: CallExpression[254,262]
      callee: Identifier[254,257] name="run"
      arguments: Literal[258,261] value="b" raw="\"b\""
  body[5]: FunctionDeclaration[264,394]
    id: Identifier[273,280] name="dynamic"
    params[0]: Identifier[281,285] name="flag"
    params[1]: AssignmentPattern[287,305]
      left: Identifier[287,293] name="output"
      right: Literal[296,305] value="default" raw="\"default\""
    body: BlockStatement[307,394]
      body[0]: IfStatement[310,366]
        test: BinaryExpression[314,326] operator="==="
          left: Identifier[314,318] name="flag"
          right: Literal[323,326] value="b" raw="\"b\""
        consequent: BlockStatement[328,366]
          body: ExpressionStatement[330,364]
            expression: AssignmentExpression[330,363] operator="="
              left: Identifier[330,336] name="output"
              right: CallExpression[339,363]
                callee: MemberExpression[339,349]
                  object: Identifier[339,344] name="trace"
                  property: Identifier[345,349] name="push"
                arguments: Literal[350,362] value="assignment" raw="\"assignment\""
      body[1]: ExpressionStatement[368,392]
        expression: CallExpression[368,391]
          callee: MemberExpression[368,383]
            object: Identifier[368,376] name="receiver"
            property: Identifier[377,383] name="accept"
          arguments: Identifier[384,390] name="output"
  body[6]: ExpressionStatement[395,408]
    expression: CallExpression[395,407]
      callee: Identifier[395,402] name="dynamic"
      arguments: Literal[403,406] value="b" raw="\"b\""
  body[7]: FunctionDeclaration[409,545]
    id: Identifier[418,423] name="extra"
    params[0]: Identifier[424,428] name="flag"
    params[1]: AssignmentPattern[430,448]
      left: Identifier[430,436] name="output"
      right: Literal[439,448] value="default" raw="\"default\""
    body: BlockStatement[450,545]
      body[0]: ExpressionStatement[453,474]
        expression: CallExpression[453,473]
          callee: MemberExpression[453,463]
            object: Identifier[453,458] name="trace"
            property: Identifier[459,463] name="push"
          arguments: Literal[464,472] value="before" raw="\"before\""
      body[1]: IfStatement[476,517]
        test: BinaryExpression[480,492] operator="==="
          left: Identifier[480,484] name="flag"
          right: Literal[489,492] value="b" raw="\"b\""
        consequent: BlockStatement[494,517]
          body: ExpressionStatement[496,515]
            expression: AssignmentExpression[496,514] operator="="
              left: Identifier[496,502] name="output"
              right: Literal[505,514] value="changed" raw="\"changed\""
      body[2]: ExpressionStatement[519,543]
        expression: CallExpression[519,542]
          callee: MemberExpression[519,534]
            object: Identifier[519,527] name="receiver"
            property: Identifier[528,534] name="accept"
          arguments: Identifier[535,541] name="output"
  body[8]: ExpressionStatement[546,557]
    expression: CallExpression[546,556]
      callee: Identifier[546,551] name="extra"
      arguments: Literal[552,555] value="b" raw="\"b\""
  body[9]: FunctionDeclaration[558,705]
    id: Identifier[567,580] name="argumentsRead"
    params[0]: Identifier[581,585] name="flag"
    params[1]: AssignmentPattern[587,605]
      left: Identifier[587,593] name="output"
      right: Literal[596,605] value="default" raw="\"default\""
    body: BlockStatement[607,705]
      body[0]: IfStatement[610,651]
        test: BinaryExpression[614,626] operator="==="
          left: Identifier[614,618] name="flag"
          right: Literal[623,626] value="b" raw="\"b\""
        consequent: BlockStatement[628,651]
          body: ExpressionStatement[630,649]
            expression: AssignmentExpression[630,648] operator="="
              left: Identifier[630,636] name="output"
              right: Literal[639,648] value="changed" raw="\"changed\""
      body[1]: ExpressionStatement[653,703]
        expression: CallExpression[653,702]
          callee: MemberExpression[653,668]
            object: Identifier[653,661] name="receiver"
            property: Identifier[662,668] name="accept"
          arguments: CallExpression[669,701]
            callee: MemberExpression[669,696]
              object: ArrayExpression[669,691]
                elements[0]: Identifier[670,676] name="output"
                elements[1]: MemberExpression[678,690] computed
                  object: Identifier[678,687] name="arguments"
                  property: Literal[688,689] value=1 raw="1"
              property: Identifier[692,696] name="join"
            arguments: Literal[697,700] value=":" raw="\":\""
  body[10]: ExpressionStatement[706,737]
    expression: CallExpression[706,736]
      callee: Identifier[706,719] name="argumentsRead"
      arguments[0]: Literal[720,723] value="b" raw="\"b\""
      arguments[1]: Literal[725,735] value="argument" raw="\"argument\""
  body[11]: ExpressionStatement[738,767]
    expression: CallExpression[738,766]
      callee: MemberExpression[738,749]
        object: Identifier[738,745] name="console"
        property: Identifier[746,749] name="log"
      arguments: CallExpression[750,765]
        callee: MemberExpression[750,760]
          object: Identifier[750,755] name="trace"
          property: Identifier[756,760] name="join"
        arguments: Literal[761,764] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const trace = [];
const receiver = {
  get accept() {
    trace.push("getter");
    return function (value) {
      trace.push(value);
    };
  },
};
function run(flag, output = "default") {
  if (flag === "b") {
    output = "changed";
  }
  receiver.accept(output);
}
run("a");
run("b");
function dynamic(flag, output = "default") {
  if (flag === "b") {
    output = trace.push("assignment");
  }
  receiver.accept(output);
}
dynamic("b");
function extra(flag, output = "default") {
  trace.push("before");
  if (flag === "b") {
    output = "changed";
  }
  receiver.accept(output);
}
extra("b");
function argumentsRead(flag, output = "default") {
  if (flag === "b") {
    output = "changed";
  }
  receiver.accept([output, arguments[1]].join(":"));
}
argumentsRead("b", "argument");
console.log(trace.join(","));
```

## prints {"mode":"minify"}: code

```
const trace=[];const receiver={get accept(){trace.push("getter");return function(value){trace.push(value)}}};function run(flag,output="default"){if(flag==="b"){output="changed"}receiver.accept(output)}run("a");run("b");function dynamic(flag,output="default"){if(flag==="b"){output=trace.push("assignment")}receiver.accept(output)}dynamic("b");function extra(flag,output="default"){trace.push("before");if(flag==="b"){output="changed"}receiver.accept(output)}extra("b");function argumentsRead(flag,output="default"){if(flag==="b"){output="changed"}receiver.accept([output,arguments[1]].join(":"))}argumentsRead("b","argument");console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
const trace=[],receiver={get accept(){return trace.push("getter"),function(value){trace.push(value)}}};function run(flag,output="default"){flag==="b"&&(output="changed"),receiver.accept(output)}run("a"),run("b");function dynamic(flag,output="default"){if(flag==="b")output=trace.push("assignment");receiver.accept(output)}dynamic("b");function extra(flag,output="default"){trace.push("before");if(flag==="b")output="changed";receiver.accept(output)}extra("b");function argumentsRead(flag,output="default"){if(flag==="b")output="changed";receiver.accept([output,arguments[1]].join(":"))}argumentsRead("b","argument"),console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
const trace=[],receiver={get accept(){return trace.push("getter"),function(t){trace.push(t)}}};function run(t,e="default"){t==="b"&&(e="changed"),receiver.accept(e)}run("a"),run("b");function dynamic(t,e="default"){if(t==="b")e=trace.push("assignment");receiver.accept(e)}dynamic("b");function extra(t,e="default"){trace.push("before");if(t==="b")e="changed";receiver.accept(e)}extra("b");function argumentsRead(t,e="default"){if(t==="b")e="changed";receiver.accept([e,arguments[1]].join(":"))}argumentsRead("b","argument"),console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false,"module":false}: code

```
const trace=[],receiver={get accept(){return trace.push("getter"),function(value){trace.push(value)}}};function run(flag,output="default"){flag==="b"&&(output="changed"),receiver.accept(output)}run("a"),run("b");function dynamic(flag,output="default"){if(flag==="b")output=trace.push("assignment");receiver.accept(output)}dynamic("b");function extra(flag,output="default"){trace.push("before");if(flag==="b")output="changed";receiver.accept(output)}extra("b");function argumentsRead(flag,output="default"){if(flag==="b")output="changed";receiver.accept([output,arguments[1]].join(":"))}argumentsRead("b","argument"),console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false,"module":false}: code

```
const trace=[],receiver={get accept(){trace.push("getter");return function(value){trace.push(value)}}};function run(flag,output="default"){flag==="b"&&(output="changed");receiver.accept(output)}run("a");run("b");function dynamic(flag,output="default"){if(flag==="b")output=trace.push("assignment");receiver.accept(output)}dynamic("b");function extra(flag,output="default"){trace.push("before");if(flag==="b")output="changed";receiver.accept(output)}extra("b");function argumentsRead(flag,output="default"){if(flag==="b")output="changed";receiver.accept([output,arguments[1]].join(":"))}argumentsRead("b","argument");console.log(trace.join(","));
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"sequences":true},"mangle":false,"module":false}: code

```
const trace=[],receiver={get accept(){return trace.push("getter"),function(value){trace.push(value)}}};function run(flag,output="default"){flag==="b"&&(output="changed"),receiver.accept(output)}run("a"),run("b");function dynamic(flag,output="default"){if(flag==="b")output=trace.push("assignment");receiver.accept(output)}dynamic("b");function extra(flag,output="default"){trace.push("before");if(flag==="b")output="changed";receiver.accept(output)}extra("b");function argumentsRead(flag,output="default"){if(flag==="b")output="changed";receiver.accept([output,arguments[1]].join(":"))}argumentsRead("b","argument"),console.log(trace.join(","));
```

## prints {"mode":"copy"}: code

```
const trace = [];
const receiver = {
 get accept() {
  trace.push("getter");
  return function(value) { trace.push(value); };
 }
};
function run(flag, output = "default") {
 if (flag === "b") { output = "changed"; }
 receiver.accept(output);
}
run("a"); run("b");
function dynamic(flag, output = "default") {
 if (flag === "b") { output = trace.push("assignment"); }
 receiver.accept(output);
}
dynamic("b");
function extra(flag, output = "default") {
 trace.push("before");
 if (flag === "b") { output = "changed"; }
 receiver.accept(output);
}
extra("b");
function argumentsRead(flag, output = "default") {
 if (flag === "b") { output = "changed"; }
 receiver.accept([output, arguments[1]].join(":"));
}
argumentsRead("b", "argument");
console.log(trace.join(","));

```

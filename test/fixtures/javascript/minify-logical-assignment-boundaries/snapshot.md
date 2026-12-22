## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] if[28,30] ([31,32] name[32,36] )[36,37] {[38,39] name[40,47] .[47,48] name[48,51] ([51,52] typeof[52,58] name[59,63] )[63,64] ;[64,65] name[66,69] name[70,74] =[75,76] num[77,78] ;[78,79] name[80,87] .[87,88] name[88,91] ([91,92] name[92,96] )[96,97] ;[97,98] }[99,100] }[101,102] function[103,111] name[112,120] ([120,121] name[121,125] )[125,126] {[127,128] const[133,138] name[139,145] =[146,147] {[148,149] }[149,150] ;[150,151] const[156,161] name[162,165] =[166,167] {[168,169] name[170,178] ([178,179] )[179,180] {[181,182] name[183,190] .[190,191] name[191,194] ([194,195] string[195,200|196,199]="key" )[200,201] ;[201,202] return[203,209] string[210,217|211,216]="value" ;[217,218] }[219,220] }[221,222] ;[222,223] if[228,230] ([231,232] name[232,236] )[236,237] name[238,244] [[244,245] name[245,248] ][248,249] =[250,251] ([252,253] name[253,260] .[260,261] name[261,264] ([264,265] string[265,272|266,271]="right" )[272,273] ,[273,274] num[275,276] )[276,277] ;[277,278] name[283,290] .[290,291] name[291,294] ([294,295] name[295,301] .[301,302] name[302,307] )[307,308] ;[308,309] }[310,311] function[312,320] name[321,329] ([329,330] name[330,334] )[334,335] {[336,337] if[342,344] ([345,346] name[346,350] )[350,351] {[352,353] name[354,361] .[361,362] name[362,365] ([365,366] string[366,373|367,372]="first" )[373,374] ;[374,375] name[376,383] .[383,384] name[384,387] ([387,388] string[388,396|389,395]="second" )[396,397] ;[397,398] }[399,400] }[401,402] function[403,411] name[412,420] ([420,421] name[421,425] )[425,426] {[427,428] name[433,436] name[437,442] ;[442,443] if[448,450] ([451,452] name[452,456] )[456,457] name[458,463] =[464,465] class[466,471] extends[472,479] [[480,481] void[481,485] num[486,487] ][487,488] [[488,489] num[489,490] ][490,491] {[492,493] }[493,494] ;[494,495] return[500,506] name[507,512] ;[512,513] }[514,515] for[516,519] ([520,521] const[521,526] name[527,531] name[532,534] [[535,536] false[536,541] ,[541,542] true[543,547] ][547,548] )[548,549] {[550,551] try[556,559] {[560,561] name[562,568] ([568,569] name[569,573] )[573,574] ;[574,575] }[576,577] catch[578,583] ([584,585] name[585,590] )[590,591] {[592,593] name[594,601] .[601,602] name[602,605] ([605,606] name[606,611] .[611,612] name[612,616] )[616,617] ;[617,618] }[619,620] name[625,633] ([633,634] name[634,638] )[638,639] ;[639,640] name[645,653] ([653,654] name[654,658] )[658,659] ;[659,660] try[665,668] {[669,670] name[671,678] .[678,679] name[679,682] ([682,683] name[683,691] ([691,692] name[692,696] )[696,697] )[697,698] ;[698,699] }[700,701] catch[702,707] ([708,709] name[709,714] )[714,715] {[716,717] name[718,725] .[725,726] name[726,729] ([729,730] name[730,735] .[735,736] name[736,740] )[740,741] ;[741,742] }[743,744] }[745,746] end=747
```

## parses: tree

```
Program[0,747] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,15] name="scoped"
    params: Identifier[16,20] name="flag"
    body: BlockStatement[22,102]
      body: IfStatement[28,100]
        test: Identifier[32,36] name="flag"
        consequent: BlockStatement[38,100]
          body[0]: ExpressionStatement[40,65]
            expression: CallExpression[40,64]
              callee: MemberExpression[40,51]
                object: Identifier[40,47] name="console"
                property: Identifier[48,51] name="log"
              arguments: UnaryExpression[52,63] prefix operator="typeof"
                argument: Identifier[59,63] name="item"
          body[1]: VariableDeclaration[66,79] kind="let"
            declarations: VariableDeclarator[70,78]
              id: Identifier[70,74] name="item"
              init: Literal[77,78] value=1 raw="1"
          body[2]: ExpressionStatement[80,98]
            expression: CallExpression[80,97]
              callee: MemberExpression[80,91]
                object: Identifier[80,87] name="console"
                property: Identifier[88,91] name="log"
              arguments: Identifier[92,96] name="item"
  body[1]: FunctionDeclaration[103,311]
    id: Identifier[112,120] name="assigned"
    params: Identifier[121,125] name="flag"
    body: BlockStatement[127,311]
      body[0]: VariableDeclaration[133,151] kind="const"
        declarations: VariableDeclarator[139,150]
          id: Identifier[139,145] name="target"
          init: ObjectExpression[148,150]
      body[1]: VariableDeclaration[156,223] kind="const"
        declarations: VariableDeclarator[162,222]
          id: Identifier[162,165] name="key"
          init: ObjectExpression[168,222]
            properties: Property[170,220] method kind="init"
              key: Identifier[170,178] name="toString"
              value: FunctionExpression[178,220]
                body: BlockStatement[181,220]
                  body[0]: ExpressionStatement[183,202]
                    expression: CallExpression[183,201]
                      callee: MemberExpression[183,194]
                        object: Identifier[183,190] name="console"
                        property: Identifier[191,194] name="log"
                      arguments: Literal[195,200] value="key" raw="\"key\""
                  body[1]: ReturnStatement[203,218]
                    argument: Literal[210,217] value="value" raw="\"value\""
      body[2]: IfStatement[228,278]
        test: Identifier[232,236] name="flag"
        consequent: ExpressionStatement[238,278]
          expression: AssignmentExpression[238,277] operator="="
            left: MemberExpression[238,249] computed
              object: Identifier[238,244] name="target"
              property: Identifier[245,248] name="key"
            right: SequenceExpression[253,276]
              expressions[0]: CallExpression[253,273]
                callee: MemberExpression[253,264]
                  object: Identifier[253,260] name="console"
                  property: Identifier[261,264] name="log"
                arguments: Literal[265,272] value="right" raw="\"right\""
              expressions[1]: Literal[275,276] value=3 raw="3"
      body[3]: ExpressionStatement[283,309]
        expression: CallExpression[283,308]
          callee: MemberExpression[283,294]
            object: Identifier[283,290] name="console"
            property: Identifier[291,294] name="log"
          arguments: MemberExpression[295,307]
            object: Identifier[295,301] name="target"
            property: Identifier[302,307] name="value"
  body[2]: FunctionDeclaration[312,402]
    id: Identifier[321,329] name="sequence"
    params: Identifier[330,334] name="flag"
    body: BlockStatement[336,402]
      body: IfStatement[342,400]
        test: Identifier[346,350] name="flag"
        consequent: BlockStatement[352,400]
          body[0]: ExpressionStatement[354,375]
            expression: CallExpression[354,374]
              callee: MemberExpression[354,365]
                object: Identifier[354,361] name="console"
                property: Identifier[362,365] name="log"
              arguments: Literal[366,373] value="first" raw="\"first\""
          body[1]: ExpressionStatement[376,398]
            expression: CallExpression[376,397]
              callee: MemberExpression[376,387]
                object: Identifier[376,383] name="console"
                property: Identifier[384,387] name="log"
              arguments: Literal[388,396] value="second" raw="\"second\""
  body[3]: FunctionDeclaration[403,515]
    id: Identifier[412,420] name="heritage"
    params: Identifier[421,425] name="flag"
    body: BlockStatement[427,515]
      body[0]: VariableDeclaration[433,443] kind="let"
        declarations: VariableDeclarator[437,442]
          id: Identifier[437,442] name="value"
      body[1]: IfStatement[448,495]
        test: Identifier[452,456] name="flag"
        consequent: ExpressionStatement[458,495]
          expression: AssignmentExpression[458,494] operator="="
            left: Identifier[458,463] name="value"
            right: ClassExpression[466,494]
              superClass: MemberExpression[480,491] computed
                object: ArrayExpression[480,488]
                  elements: UnaryExpression[481,487] prefix operator="void"
                    argument: Literal[486,487] value=0 raw="0"
                property: Literal[489,490] value=0 raw="0"
              body: ClassBody[492,494]
      body[2]: ReturnStatement[500,513]
        argument: Identifier[507,512] name="value"
  body[4]: ForOfStatement[516,746]
    left: VariableDeclaration[521,531] kind="const"
      declarations: VariableDeclarator[527,531]
        id: Identifier[527,531] name="flag"
    right: ArrayExpression[535,548]
      elements[0]: Literal[536,541] value=false raw="false"
      elements[1]: Literal[543,547] value=true raw="true"
    body: BlockStatement[550,746]
      body[0]: TryStatement[556,620]
        block: BlockStatement[560,577]
          body: ExpressionStatement[562,575]
            expression: CallExpression[562,574]
              callee: Identifier[562,568] name="scoped"
              arguments: Identifier[569,573] name="flag"
        handler: CatchClause[578,620]
          param: Identifier[585,590] name="error"
          body: BlockStatement[592,620]
            body: ExpressionStatement[594,618]
              expression: CallExpression[594,617]
                callee: MemberExpression[594,605]
                  object: Identifier[594,601] name="console"
                  property: Identifier[602,605] name="log"
                arguments: MemberExpression[606,616]
                  object: Identifier[606,611] name="error"
                  property: Identifier[612,616] name="name"
      body[1]: ExpressionStatement[625,640]
        expression: CallExpression[625,639]
          callee: Identifier[625,633] name="assigned"
          arguments: Identifier[634,638] name="flag"
      body[2]: ExpressionStatement[645,660]
        expression: CallExpression[645,659]
          callee: Identifier[645,653] name="sequence"
          arguments: Identifier[654,658] name="flag"
      body[3]: TryStatement[665,744]
        block: BlockStatement[669,701]
          body: ExpressionStatement[671,699]
            expression: CallExpression[671,698]
              callee: MemberExpression[671,682]
                object: Identifier[671,678] name="console"
                property: Identifier[679,682] name="log"
              arguments: CallExpression[683,697]
                callee: Identifier[683,691] name="heritage"
                arguments: Identifier[692,696] name="flag"
        handler: CatchClause[702,744]
          param: Identifier[709,714] name="error"
          body: BlockStatement[716,744]
            body: ExpressionStatement[718,742]
              expression: CallExpression[718,741]
                callee: MemberExpression[718,729]
                  object: Identifier[718,725] name="console"
                  property: Identifier[726,729] name="log"
                arguments: MemberExpression[730,740]
                  object: Identifier[730,735] name="error"
                  property: Identifier[736,740] name="name"
```

## prints {"mode":"beautify"}: code

```
function scoped(flag) {
  if (flag) {
    console.log(typeof item);
    let item = 1;
    console.log(item);
  }
}
function assigned(flag) {
  const target = {};
  const key = {
    toString() {
      console.log("key");
      return "value";
    },
  };
  if (flag) target[key] = (console.log("right"), 3);
  console.log(target.value);
}
function sequence(flag) {
  if (flag) {
    console.log("first");
    console.log("second");
  }
}
function heritage(flag) {
  let value;
  if (flag) value = class extends [void 0][0] {};
  return value;
}
for (const flag of [false, true]) {
  try {
    scoped(flag);
  } catch (error) {
    console.log(error.name);
  }
  assigned(flag);
  sequence(flag);
  try {
    console.log(heritage(flag));
  } catch (error) {
    console.log(error.name);
  }
}
```

## prints {"mode":"minify"}: code

```
function scoped(flag){if(flag){console.log(typeof item);let item=1;console.log(item)}}function assigned(flag){const target={};const key={toString(){console.log("key");return"value"}};if(flag)target[key]=(console.log("right"),3);console.log(target.value)}function sequence(flag){if(flag){console.log("first");console.log("second")}}function heritage(flag){let value;if(flag)value=class extends[void 0][0]{};return value}for(const flag of[false,true]){try{scoped(flag)}catch(error){console.log(error.name)}assigned(flag);sequence(flag);try{console.log(heritage(flag))}catch(error){console.log(error.name)}}
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false}: code

```
function scoped(flag){if(flag){console.log(typeof item);let item=1;console.log(1)}}function assigned(flag){let target={};if(flag)target[{toString:()=>(console.log(`key`),`value`)}]=(console.log(`right`),3);console.log(target.value)}function sequence(flag){if(flag)console.log(`first`),console.log(`second`)}function heritage(flag){let value;if(flag)value=class extends(void 0){};return value}for(let flag of[!1,!0]){try{scoped(flag)}catch(error){console.log(error.name)}assigned(flag),sequence(flag);try{console.log(heritage(flag))}catch(error){console.log(error.name)}}
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":true}: code

```
function scoped(o){if(o){console.log(typeof o);let o=1;console.log(1)}}function assigned(o){let e={};if(o)e[{toString:()=>(console.log(`key`),`value`)}]=(console.log(`right`),3);console.log(e.value)}function sequence(o){if(o)console.log(`first`),console.log(`second`)}function heritage(o){let e;if(o)e=class extends(void 0){};return e}for(let o of[!1,!0]){try{scoped(o)}catch(o){console.log(o.name)}assigned(o),sequence(o);try{console.log(heritage(o))}catch(o){console.log(o.name)}}
```

## prints {"mode":"copy"}: code

```
function scoped(flag) {
    if (flag) { console.log(typeof item); let item = 1; console.log(item); }
}
function assigned(flag) {
    const target = {};
    const key = { toString() { console.log("key"); return "value"; } };
    if (flag) target[key] = (console.log("right"), 3);
    console.log(target.value);
}
function sequence(flag) {
    if (flag) { console.log("first"); console.log("second"); }
}
function heritage(flag) {
    let value;
    if (flag) value = class extends [void 0][0] {};
    return value;
}
for (const flag of [false, true]) {
    try { scoped(flag); } catch (error) { console.log(error.name); }
    assigned(flag);
    sequence(flag);
    try { console.log(heritage(flag)); } catch (error) { console.log(error.name); }
}

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function scoped(flag){if(flag){console.log(typeof item);let item=1;console.log(1)}}function assigned(flag){let target={};if(flag)target[{toString:()=>(console.log(`key`),`value`)}]=(console.log(`right`),3);console.log(target.value)}function sequence(flag){if(flag)console.log(`first`),console.log(`second`)}function heritage(flag){let value;if(flag)value=class extends(void 0){};return value}for(let flag of[!1,!0]){try{scoped(flag)}catch(error){console.log(error.name)}assigned(flag),sequence(flag);try{console.log(heritage(flag))}catch(error){console.log(error.name)}}
```

## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] )[13,14] {[15,16] name[21,22] :[22,23] for[24,27] ([28,29] ;[29,30] ;[30,31] )[31,32] {[33,34] for[43,46] ([47,48] ;[48,49] null[50,54] ==/!=/===/!==[55,58] name[59,60] .[60,61] name[61,68] ;[68,69] )[70,71] {[72,73] if[86,88] ([89,90] null[90,94] ==/!=/===/!==[95,98] name[99,100] .[100,101] return[101,107] ||[108,110] name[111,113] ([113,114] name[114,115] .[115,116] return[116,122] )[122,123] )[123,124] return[125,131] null[132,136] ;[136,137] name[150,151] =[152,153] name[154,155] .[155,156] return[156,162] ;[162,163] }[172,173] for[182,185] ([186,187] name[200,201] .[201,202] name[202,209] .[209,210] return[210,216] =[217,218] name[219,220] .[220,221] return[221,227] ,[227,228] name[229,230] =[231,232] name[233,234] .[234,235] name[235,242] ;[242,243] num[256,257] ==/!=/===/!==[258,261] name[262,263] .[263,264] name[264,267] &&[268,270] num[271,272] ==/!=/===/!==[273,276] name[277,278] .[278,279] name[279,282] &&[283,285] num[286,288] ==/!=/===/!==[289,292] name[293,294] .[294,295] name[295,298] ;[298,299] )[309,310] {[311,312] if[325,327] ([328,329] num[329,330] &[331,332] name[333,334] .[334,335] name[335,340] )[340,341] continue[342,350] name[351,352] ;[352,353] if[366,368] ([369,370] null[370,374] ==/!=/===/!==[375,378] name[379,380] .[380,381] name[381,386] ||[387,389] num[390,391] ==/!=/===/!==[392,395] name[396,397] .[397,398] name[398,401] )[401,402] continue[403,411] name[412,413] ;[413,414] ([427,428] name[428,429] .[429,430] name[430,435] .[435,436] return[436,442] =[443,444] name[445,446] )[446,447] ,[447,448] ([449,450] name[450,451] =[452,453] name[454,455] .[455,456] name[456,461] )[461,462] ;[462,463] }[472,473] if[482,484] ([485,486] !/~[486,487] ([487,488] num[488,489] &[490,491] name[492,493] .[493,494] name[494,499] )[499,500] )[500,501] return[502,508] name[509,510] .[510,511] name[511,520] ;[520,521] }[526,527] }[528,529] function[531,539] name[540,542] ([542,543] name[543,547] )[547,548] {[549,550] name[551,558] .[558,559] name[559,562] ([562,563] string[563,567|564,566]="Mj" ,[567,568] name[569,573] )[573,574] ;[574,575] return[576,582] false[583,588] ;[588,589] }[590,591] const[592,597] name[598,604] =[605,606] [[607,608] ][608,609] ;[609,610] const[611,616] name[617,621] =[622,623] new[624,627] name[628,633] ([633,634] {[634,635] name[635,642] :[642,643] {[644,645] name[645,648] :[648,649] num[650,651] ,[651,652] name[653,658] :[658,659] num[660,661] ,[661,662] name[663,672] :[672,673] string[674,680|675,679]="PASS" }[680,681] ,[681,682] return[683,689] :[689,690] null[691,695] }[695,696] ,[696,697] {[698,699] name[699,702] ([702,703] name[703,709] ,[709,710] name[710,713] )[713,714] {[714,715] name[715,721] .[721,722] name[722,726] ([726,727] name[727,733] ([733,734] name[734,737] )[737,738] )[738,739] ;[739,740] return[740,746] name[747,753] [[753,754] name[754,757] ][757,758] ;[758,759] }[759,760] }[760,761] )[761,762] ;[762,763] name[764,771] .[771,772] name[772,775] ([775,776] name[776,778] ([778,779] name[779,783] )[783,784] ,[784,785] name[786,792] .[792,793] name[793,797] ([797,798] string[798,801|799,800]="," )[801,802] )[802,803] ;[803,804] end=805
```

## parses: tree

```
Program[0,805] sourceType="module"
  body[0]: FunctionDeclaration[0,529]
    id: Identifier[9,11] name="Nj"
    params: Identifier[12,13] name="a"
    body: BlockStatement[15,529]
      body: LabeledStatement[21,527]
        label: Identifier[21,22] name="a"
        body: ForStatement[24,527]
          body: BlockStatement[33,527]
            body[0]: ForStatement[43,173]
              test: BinaryExpression[50,68] operator="==="
                left: Literal[50,54] raw="null"
                right: MemberExpression[59,68]
                  object: Identifier[59,60] name="a"
                  property: Identifier[61,68] name="sibling"
              body: BlockStatement[72,173]
                body[0]: IfStatement[86,137]
                  test: LogicalExpression[90,123] operator="||"
                    left: BinaryExpression[90,107] operator="==="
                      left: Literal[90,94] raw="null"
                      right: MemberExpression[99,107]
                        object: Identifier[99,100] name="a"
                        property: Identifier[101,107] name="return"
                    right: CallExpression[111,123]
                      callee: Identifier[111,113] name="Mj"
                      arguments: MemberExpression[114,122]
                        object: Identifier[114,115] name="a"
                        property: Identifier[116,122] name="return"
                  consequent: ReturnStatement[125,137]
                    argument: Literal[132,136] raw="null"
                body[1]: ExpressionStatement[150,163]
                  expression: AssignmentExpression[150,162] operator="="
                    left: Identifier[150,151] name="a"
                    right: MemberExpression[154,162]
                      object: Identifier[154,155] name="a"
                      property: Identifier[156,162] name="return"
            body[1]: ForStatement[182,473]
              init: SequenceExpression[200,242]
                expressions[0]: AssignmentExpression[200,227] operator="="
                  left: MemberExpression[200,216]
                    object: MemberExpression[200,209]
                      object: Identifier[200,201] name="a"
                      property: Identifier[202,209] name="sibling"
                    property: Identifier[210,216] name="return"
                  right: MemberExpression[219,227]
                    object: Identifier[219,220] name="a"
                    property: Identifier[221,227] name="return"
                expressions[1]: AssignmentExpression[229,242] operator="="
                  left: Identifier[229,230] name="a"
                  right: MemberExpression[233,242]
                    object: Identifier[233,234] name="a"
                    property: Identifier[235,242] name="sibling"
              test: LogicalExpression[256,298] operator="&&"
                left: LogicalExpression[256,282] operator="&&"
                  left: BinaryExpression[256,267] operator="!=="
                    left: Literal[256,257] value=5 raw="5"
                    right: MemberExpression[262,267]
                      object: Identifier[262,263] name="a"
                      property: Identifier[264,267] name="tag"
                  right: BinaryExpression[271,282] operator="!=="
                    left: Literal[271,272] value=6 raw="6"
                    right: MemberExpression[277,282]
                      object: Identifier[277,278] name="a"
                      property: Identifier[279,282] name="tag"
                right: BinaryExpression[286,298] operator="!=="
                  left: Literal[286,288] value=18 raw="18"
                  right: MemberExpression[293,298]
                    object: Identifier[293,294] name="a"
                    property: Identifier[295,298] name="tag"
              body: BlockStatement[311,473]
                body[0]: IfStatement[325,353]
                  test: BinaryExpression[329,340] operator="&"
                    left: Literal[329,330] value=2 raw="2"
                    right: MemberExpression[333,340]
                      object: Identifier[333,334] name="a"
                      property: Identifier[335,340] name="flags"
                  consequent: ContinueStatement[342,353]
                    label: Identifier[351,352] name="a"
                body[1]: IfStatement[366,414]
                  test: LogicalExpression[370,401] operator="||"
                    left: BinaryExpression[370,386] operator="==="
                      left: Literal[370,374] raw="null"
                      right: MemberExpression[379,386]
                        object: Identifier[379,380] name="a"
                        property: Identifier[381,386] name="child"
                    right: BinaryExpression[390,401] operator="==="
                      left: Literal[390,391] value=4 raw="4"
                      right: MemberExpression[396,401]
                        object: Identifier[396,397] name="a"
                        property: Identifier[398,401] name="tag"
                  consequent: ContinueStatement[403,414]
                    label: Identifier[412,413] name="a"
                body[2]: ExpressionStatement[427,463]
                  expression: SequenceExpression[427,462]
                    expressions[0]: AssignmentExpression[428,446] operator="="
                      left: MemberExpression[428,442]
                        object: MemberExpression[428,435]
                          object: Identifier[428,429] name="a"
                          property: Identifier[430,435] name="child"
                        property: Identifier[436,442] name="return"
                      right: Identifier[445,446] name="a"
                    expressions[1]: AssignmentExpression[450,461] operator="="
                      left: Identifier[450,451] name="a"
                      right: MemberExpression[454,461]
                        object: Identifier[454,455] name="a"
                        property: Identifier[456,461] name="child"
            body[2]: IfStatement[482,521]
              test: UnaryExpression[486,500] prefix operator="!"
                argument: BinaryExpression[488,499] operator="&"
                  left: Literal[488,489] value=2 raw="2"
                  right: MemberExpression[492,499]
                    object: Identifier[492,493] name="a"
                    property: Identifier[494,499] name="flags"
              consequent: ReturnStatement[502,521]
                argument: MemberExpression[509,520]
                  object: Identifier[509,510] name="a"
                  property: Identifier[511,520] name="stateNode"
  body[1]: FunctionDeclaration[531,591]
    id: Identifier[540,542] name="Mj"
    params: Identifier[543,547] name="node"
    body: BlockStatement[549,591]
      body[0]: ExpressionStatement[551,575]
        expression: CallExpression[551,574]
          callee: MemberExpression[551,562]
            object: Identifier[551,558] name="console"
            property: Identifier[559,562] name="log"
          arguments[0]: Literal[563,567] value="Mj" raw="\"Mj\""
          arguments[1]: Identifier[569,573] name="node"
      body[1]: ReturnStatement[576,589]
        argument: Literal[583,588] value=false raw="false"
  body[2]: VariableDeclaration[592,610] kind="const"
    declarations: VariableDeclarator[598,609]
      id: Identifier[598,604] name="events"
      init: ArrayExpression[607,609]
  body[3]: VariableDeclaration[611,763] kind="const"
    declarations: VariableDeclarator[617,762]
      id: Identifier[617,621] name="node"
      init: NewExpression[624,762]
        callee: Identifier[628,633] name="Proxy"
        arguments[0]: ObjectExpression[634,696]
          properties[0]: Property[635,681] kind="init"
            key: Identifier[635,642] name="sibling"
            value: ObjectExpression[644,681]
              properties[0]: Property[645,651] kind="init"
                key: Identifier[645,648] name="tag"
                value: Literal[650,651] value=5 raw="5"
              properties[1]: Property[653,661] kind="init"
                key: Identifier[653,658] name="flags"
                value: Literal[660,661] value=0 raw="0"
              properties[2]: Property[663,680] kind="init"
                key: Identifier[663,672] name="stateNode"
                value: Literal[674,680] value="PASS" raw="\"PASS\""
          properties[1]: Property[683,695] kind="init"
            key: Identifier[683,689] name="return"
            value: Literal[691,695] raw="null"
        arguments[1]: ObjectExpression[698,761]
          properties: Property[699,760] method kind="init"
            key: Identifier[699,702] name="get"
            value: FunctionExpression[702,760]
              params[0]: Identifier[703,709] name="target"
              params[1]: Identifier[710,713] name="key"
              body: BlockStatement[714,760]
                body[0]: ExpressionStatement[715,740]
                  expression: CallExpression[715,739]
                    callee: MemberExpression[715,726]
                      object: Identifier[715,721] name="events"
                      property: Identifier[722,726] name="push"
                    arguments: CallExpression[727,738]
                      callee: Identifier[727,733] name="String"
                      arguments: Identifier[734,737] name="key"
                body[1]: ReturnStatement[740,759]
                  argument: MemberExpression[747,758] computed
                    object: Identifier[747,753] name="target"
                    property: Identifier[754,757] name="key"
  body[4]: ExpressionStatement[764,804]
    expression: CallExpression[764,803]
      callee: MemberExpression[764,775]
        object: Identifier[764,771] name="console"
        property: Identifier[772,775] name="log"
      arguments[0]: CallExpression[776,784]
        callee: Identifier[776,778] name="Nj"
        arguments: Identifier[779,783] name="node"
      arguments[1]: CallExpression[786,802]
        callee: MemberExpression[786,797]
          object: Identifier[786,792] name="events"
          property: Identifier[793,797] name="join"
        arguments: Literal[798,801] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function Nj(a) {
  a: for (;;) {
    for (;null === a.sibling;) {
      if (null === a.return || Mj(a.return)) return null;
      a = a.return;
    }
    for (
      a.sibling.return = a.return, a = a.sibling; 5 !== a.tag && 6 !== a.tag &&
        18 !== a.tag;
    ) {
      if (2 & a.flags) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      a.child.return = a, a = a.child;
    }
    if (!(2 & a.flags)) return a.stateNode;
  }
}

function Mj(node) {
  console.log("Mj", node);
  return false;
}
const events = [];
const node =
  new Proxy(
    { sibling: { tag: 5, flags: 0, stateNode: "PASS" }, return: null },
    {
      get(target, key) {
        events.push(String(key));
        return target[key];
      },
    }
  );
console.log(Nj(node), events.join(","));
```

## prints {"mode":"minify"}: code

```
function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags)continue a;if(null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}function Mj(node){console.log("Mj",node);return false}const events=[];const node=new Proxy({sibling:{tag:5,flags:0,stateNode:"PASS"},return:null},{get(target,key){events.push(String(key));return target[key]}});console.log(Nj(node),events.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function Nj(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(2&a.flags||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}function Mj(node){return console.log("Mj",node),!1}const events=[],node=new Proxy({sibling:{tag:5,flags:0,stateNode:"PASS"},return:null},{get(target,key){return events.push(String(key)),target[key]}});console.log(Nj(node),events.join(","));
```

## prints {"mode":"copy"}: code

```
function Nj(a) {
    a: for (;;) {
        for (; null === a.sibling; ) {
            if (null === a.return || Mj(a.return)) return null;
            a = a.return;
        }
        for (
            a.sibling.return = a.return, a = a.sibling;
            5 !== a.tag && 6 !== a.tag && 18 !== a.tag;

        ) {
            if (2 & a.flags) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            (a.child.return = a), (a = a.child);
        }
        if (!(2 & a.flags)) return a.stateNode;
    }
}

function Mj(node) { console.log("Mj", node); return false; }
const events = [];
const node = new Proxy({sibling: {tag: 5, flags: 0, stateNode: "PASS"}, return: null}, {get(target,key){events.push(String(key));return target[key];}});
console.log(Nj(node), events.join(","));

```
